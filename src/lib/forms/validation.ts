import { allFields, type Field, type FormDefinition } from "./definitions";

export type FormValue = string | string[];
export type FormValues = Record<string, FormValue>;
export type FormErrors = Record<string, string>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DEFAULT_MAX = { text: 200, textarea: 3000 } as const;

/**
 * An uploaded file travels inside the form values as a JSON string, so the
 * same definitions, validation and JSON request work for every field type.
 */
export type FileValue = { name: string; type: string; size: number; data: string };

export function parseFileValue(raw: FormValue | undefined): FileValue | null {
  if (typeof raw !== "string" || !raw) return null;
  try {
    const v = JSON.parse(raw) as Partial<FileValue>;
    if (typeof v.name !== "string" || typeof v.data !== "string") return null;
    return { name: v.name, type: String(v.type ?? ""), size: Number(v.size ?? 0), data: v.data };
  } catch {
    return null;
  }
}

/** Real byte size of base64 data (never trust the size the browser claims). */
export function base64Bytes(data: string): number {
  const padding = data.endsWith("==") ? 2 : data.endsWith("=") ? 1 : 0;
  return Math.floor((data.length * 3) / 4) - padding;
}

export const formatBytes = (n: number) =>
  n >= 1024 * 1024 ? `${(n / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;

export function emptyValueFor(field: Field): FormValue {
  return field.type === "checkboxes" ? [] : "";
}

export function initialValues(def: FormDefinition, defaults: Partial<FormValues> = {}): FormValues {
  const values: FormValues = {};
  for (const f of allFields(def)) values[f.name] = defaults[f.name] ?? emptyValueFor(f);
  return values;
}

/** Validates a single field. Returns an error message or null. */
export function validateField(field: Field, raw: FormValue | undefined): string | null {
  const label = field.label.replace(/\s*\(optional\)$/i, "");

  if (field.type === "checkboxes") {
    const arr = Array.isArray(raw) ? raw : [];
    const allowed = new Set(field.options.map((o) => o.value));
    if (arr.some((v) => !allowed.has(v))) return "Please choose from the listed options.";
    if (field.required && arr.length === 0) return "Please choose at least one option.";
    return null;
  }

  if (field.type === "file") {
    const file = parseFileValue(raw);
    if (!file) return field.required ? `Please upload your ${label}.` : null;
    const ext = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
    const allowed = field.accept.split(",").map((a) => a.trim().toLowerCase());
    if (!allowed.includes(ext)) {
      const names = allowed.map((a) => a.replace(".", "").toUpperCase());
      const list = names.length > 1 ? `${names.slice(0, -1).join(", ")} or ${names[names.length - 1]}` : names[0];
      return `Please upload a ${list} file.`;
    }
    const size = Math.max(file.size, base64Bytes(file.data));
    if (size > field.maxSizeMB * 1024 * 1024) return `This file is ${formatBytes(size)}. The limit is ${field.maxSizeMB} MB.`;
    if (!file.data) return "We couldn't read this file. Please choose it again.";
    return null;
  }

  const value = typeof raw === "string" ? raw.trim() : "";

  if (field.type === "consent") {
    return field.required && value !== "yes" ? "Please confirm to continue." : null;
  }

  if (!value) {
    if (!field.required) return null;
    if (field.type === "select" || field.type === "radio") return "Please choose an option.";
    if (field.type === "textarea") return "Please add a few words here.";
    return `Please enter your ${label.toLowerCase()}.`;
  }

  if (field.type === "select" || field.type === "radio") {
    if (!field.options.some((o) => o.value === value)) {
      return field.type === "radio" ? "Please choose one option." : "Please choose an option.";
    }
    return null;
  }

  if (field.type === "email" && !EMAIL_RE.test(value)) {
    return "Please enter a valid email address, like name@example.com.";
  }

  const max = field.maxLength ?? (field.type === "textarea" ? DEFAULT_MAX.textarea : DEFAULT_MAX.text);
  if (value.length > max) return `Please keep this under ${max} characters.`;
  if (field.minLength && value.length < field.minLength) {
    return `Please write at least ${field.minLength} characters (currently ${value.length}).`;
  }
  return null;
}

export function validateForm(def: FormDefinition, values: FormValues): FormErrors {
  const errors: FormErrors = {};
  for (const field of allFields(def)) {
    const err = validateField(field, values[field.name]);
    if (err) errors[field.name] = err;
  }
  return errors;
}

/** Keeps only known fields with the right shape (used on the server). */
export function sanitizeValues(def: FormDefinition, input: unknown): FormValues {
  const source = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const clean: FormValues = {};
  for (const field of allFields(def)) {
    const v = source[field.name];
    if (field.type === "checkboxes") {
      clean[field.name] = Array.isArray(v) ? v.filter((x): x is string => typeof x === "string").slice(0, 30) : [];
    } else if (field.type === "file") {
      // Keep the whole file; validateField enforces the size limit.
      const file = parseFileValue(typeof v === "string" ? v : "");
      clean[field.name] = file
        ? JSON.stringify({ name: file.name.slice(0, 200), type: file.type.slice(0, 100), size: file.size, data: file.data })
        : "";
    } else {
      clean[field.name] = typeof v === "string" ? v.slice(0, 6000) : "";
    }
  }
  return clean;
}

/** Converts values to readable "Label: answer" lines (email fallback / webhook). */
export function toReadableLines(def: FormDefinition, values: FormValues): string[] {
  return allFields(def)
    .filter((f) => f.type !== "consent")
    .map((f) => {
      const v = values[f.name];
      let display: string;
      if (f.type === "file") {
        const file = parseFileValue(v);
        display = file ? `${file.name} (${formatBytes(Math.max(file.size, base64Bytes(file.data)))}, attached)` : "";
      } else if ("options" in f) {
        const labels = (Array.isArray(v) ? v : [v])
          .filter(Boolean)
          .map((val) => f.options.find((o) => o.value === val)?.label ?? val);
        display = labels.join(", ");
      } else {
        display = Array.isArray(v) ? v.join(", ") : (v ?? "");
      }
      return `${f.label.replace(/\s*\(optional\)$/i, "")}: ${display.trim() || "-"}`;
    });
}
