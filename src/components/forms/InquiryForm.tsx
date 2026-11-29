"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CircleCheck, FileText, Info, LoaderCircle, Mail, Send, Upload, X } from "lucide-react";
import { forms, HONEYPOT_FIELD, type Field, type FormId } from "@/lib/forms/definitions";
import {
  formatBytes,
  initialValues,
  parseFileValue,
  toReadableLines,
  validateField,
  validateForm,
  type FormErrors,
  type FormValue,
  type FormValues,
} from "@/lib/forms/validation";
import { cn } from "@/lib/cn";
import { buttonClasses } from "@/components/ui/primitives";

type Status = "idle" | "submitting" | "success" | "not_configured" | "error";

const fieldBase =
  "block w-full rounded-xl border bg-white px-4 py-3 text-[0.98rem] text-navy placeholder:text-navy/40 transition-colors duration-200 focus:border-navy focus:outline-none focus:ring-4 focus:ring-gold/30";

export function InquiryForm({
  formId,
  defaultValues,
  className,
}: {
  formId: FormId;
  defaultValues?: Partial<FormValues>;
  className?: string;
}) {
  const def = forms[formId];
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const [values, setValues] = useState<FormValues>(() => initialValues(def, defaultValues));
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const fieldId = (name: string) => `${uid}-${name}`;

  const setValue = (field: Field, value: FormValue) => {
    setValues((prev) => ({ ...prev, [field.name]: value }));
    // Re-validate live once a field has been touched or already shows an error.
    // File fields validate right away so size/type problems show immediately.
    if (touched[field.name] || errors[field.name] || field.type === "file") {
      const err = validateField(field, value);
      setErrors((prev) => {
        const next = { ...prev };
        if (err) next[field.name] = err;
        else delete next[field.name];
        return next;
      });
    }
  };

  const onBlur = (field: Field) => {
    setTouched((prev) => ({ ...prev, [field.name]: true }));
    const err = validateField(field, values[field.name]);
    setErrors((prev) => {
      const next = { ...prev };
      if (err) next[field.name] = err;
      else delete next[field.name];
      return next;
    });
  };

  const focusFirstError = (errs: FormErrors) => {
    const first = def.sections.flatMap((s) => s.fields).find((f) => errs[f.name]);
    if (!first) return;
    const el =
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(fieldId(first.name))}`) ??
      formRef.current?.querySelector<HTMLElement>(`[name="${first.name}"]`);
    // For option groups, focus the first input inside the group.
    const target = el?.tagName === "FIELDSET" ? el.querySelector<HTMLElement>("input") : el;
    target?.focus();
  };

  const mailtoHref = () => {
    const firstName = String(values.fullName ?? "").split(" ")[0];
    const subject = `${def.name}${firstName ? ` from ${firstName}` : ""}`;
    // Files can't travel in a mailto link, so ask the visitor to attach them.
    const body = toReadableLines(def, values)
      .join("\n")
      .replace(/, attached\)/g, ", please attach it to this email)");
    const encoded = encodeURIComponent(body.length > 1800 ? `${body.slice(0, 1800)}…` : body);
    return `mailto:${def.fallbackEmail}?subject=${encodeURIComponent(subject)}&body=${encoded}`;
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    const errs = validateForm(def, values);
    setSubmitAttempted(true);
    setErrors(errs);
    setTouched(Object.fromEntries(Object.keys(values).map((k) => [k, true])));
    if (Object.keys(errs).length > 0) {
      setStatus("idle");
      focusFirstError(errs);
      return;
    }

    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formId: def.id, data: { ...values, [HONEYPOT_FIELD]: honeypot } }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        message?: string;
        errors?: FormErrors;
      };

      if (res.ok && data.ok) {
        setStatus("success");
      } else if (data.code === "not_configured") {
        setStatus("not_configured");
      } else if (data.code === "invalid" && data.errors) {
        setErrors(data.errors);
        setStatus("idle");
        focusFirstError(data.errors);
        return;
      } else {
        setServerMessage(data.message ?? "Something went wrong.");
        setStatus("error");
      }
    } catch {
      setServerMessage("We couldn't reach the server. Please check your connection and try again.");
      setStatus("error");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const errorCount = Object.keys(errors).length;
  const showSummary = submitAttempted && errorCount > 0;

  /* ── Success ─────────────────────────────────────────────────────────────── */
  if (status === "success") {
    const firstName = String(values.fullName ?? "").split(" ")[0];
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className={cn("rounded-[var(--radius-card)] border border-line bg-white p-8 outline-none sm:p-12", className)}
      >
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-gold/20 text-gold-ink">
          <CircleCheck aria-hidden className="size-7" />
        </span>
        {firstName && <p className="mt-6 font-semibold text-gold-ink">Hello, {firstName}.</p>}
        <h3 className={cn("font-display text-3xl text-navy", firstName ? "mt-2" : "mt-6")}>{def.successTitle}</h3>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-navy/70">{def.successMessage}</p>
        <Link href="/" className={buttonClasses("outline-dark", "mt-8")}>
          Back to home
        </Link>
      </div>
    );
  }

  /* ── Form ────────────────────────────────────────────────────────────────── */
  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      aria-busy={status === "submitting"}
      className={cn("relative rounded-[var(--radius-card)] border border-line bg-white p-6 sm:p-10", className)}
    >
      <p className="text-sm text-navy/70">
        Fields marked <span className="font-semibold text-gold-ink">*</span> are required.
      </p>

      {/* Honeypot: hidden from people and assistive technology */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={fieldId(HONEYPOT_FIELD)}>Leave this field empty</label>
        <input
          id={fieldId(HONEYPOT_FIELD)}
          name={HONEYPOT_FIELD}
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <AnimatePresence>
        {showSummary && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            role="alert"
            className="mt-6 overflow-hidden rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800"
          >
            <p className="flex items-center gap-2 font-semibold">
              <CircleAlert aria-hidden className="size-4" />
              Please check {errorCount === 1 ? "1 field" : `${errorCount} fields`} below.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-6 space-y-10">
        {def.sections.map((section, si) => (
          <fieldset key={si} className="min-w-0">
            {section.title && (
              <legend className="mb-1">
                <span className="font-display text-2xl text-navy">{section.title}</span>
              </legend>
            )}
            {section.description && <p className="mb-6 text-navy/65">{section.description}</p>}
            <div className={cn("grid gap-x-5 gap-y-6 sm:grid-cols-2", !section.title && "mt-0", section.title && !section.description && "mt-5")}>
              {section.fields.map((field) => (
                <FieldControl
                  key={field.name}
                  field={field}
                  id={fieldId(field.name)}
                  value={values[field.name]}
                  error={errors[field.name]}
                  onChange={(v) => setValue(field, v)}
                  onBlur={() => onBlur(field)}
                />
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-sm text-navy/60">
          We use your details only to respond. See our{" "}
          <Link href="/privacy" className="font-medium text-navy underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className={buttonClasses("navy", "w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto")}
        >
          {status === "submitting" ? (
            <>
              <LoaderCircle aria-hidden className="size-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              {def.submitLabel}
              <Send aria-hidden className="size-4" />
            </>
          )}
        </button>
      </div>

      {/* Live region for status changes */}
      <div aria-live="polite" className="sr-only">
        {status === "submitting" ? "Sending your submission." : ""}
      </div>

      <AnimatePresence>
        {(status === "not_configured" || status === "error") && (
          <motion.div
            ref={statusRef}
            tabIndex={-1}
            role="alert"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={cn(
              "mt-6 rounded-2xl border px-5 py-5 outline-none sm:px-6",
              status === "not_configured" ? "border-gold/50 bg-gold-soft/40" : "border-red-200 bg-red-50",
            )}
          >
            {status === "not_configured" ? (
              <>
                <p className="flex items-start gap-2 font-semibold text-navy">
                  <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-gold-ink" />
                  Your form is complete, but online submissions aren&apos;t connected yet. Nothing has been sent.
                </p>
                <p className="mt-2 pl-7 text-sm text-navy/75">
                  You can send the same details by email instead. We&apos;ll open your email app with everything filled in.
                </p>
                <a href={mailtoHref()} className={buttonClasses("navy", "mt-4 ml-7 min-h-11 px-5 text-sm")}>
                  <Mail aria-hidden className="size-4" />
                  Email {def.fallbackEmail}
                </a>
              </>
            ) : (
              <>
                <p className="flex items-start gap-2 font-semibold text-red-800">
                  <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
                  {serverMessage}
                </p>
                <p className="mt-2 pl-7 text-sm text-red-800/80">
                  Please try again in a moment, or{" "}
                  <a href={mailtoHref()} className="font-semibold underline underline-offset-2">
                    send your details by email
                  </a>
                  .
                </p>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}

/* ── Individual field renderer ─────────────────────────────────────────────── */
function FieldControl({
  field,
  id,
  value,
  error,
  onChange,
  onBlur,
}: {
  field: Field;
  id: string;
  value: FormValue;
  error?: string;
  onChange: (v: FormValue) => void;
  onBlur: () => void;
}) {
  const helpId = field.help ? `${id}-help` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [helpId, errorId].filter(Boolean).join(" ") || undefined;
  const wide = !field.half || field.type === "checkboxes" || field.type === "radio" || field.type === "textarea";

  const required = field.required ? (
    <span aria-hidden className="ml-0.5 text-gold-ink">
      *
    </span>
  ) : null;

  const help = field.help ? (
    <p id={helpId} className="mt-1.5 text-sm text-navy/60">
      {field.help}
    </p>
  ) : null;

  const errorText = error ? (
      <p id={errorId} className="mt-2 flex items-center gap-1.5 text-sm font-medium text-red-700">
        <CircleAlert aria-hidden className="size-4 shrink-0" />
      {error}
    </p>
  ) : null;

  const borderClass = error ? "border-red-400" : "border-navy/15 hover:border-navy/30";

  /* Consent checkbox */
  if (field.type === "consent") {
    return (
      <div className="sm:col-span-2">
        <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-[0.95rem] leading-relaxed text-navy/80">
          <input
            id={id}
            name={field.name}
            type="checkbox"
            checked={value === "yes"}
            onChange={(e) => onChange(e.target.checked ? "yes" : "")}
            onBlur={onBlur}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            aria-required={field.required}
            className="mt-1 size-5 shrink-0 cursor-pointer rounded accent-navy"
          />
          <span>
            {field.label}
            {required}
          </span>
        </label>
        {errorText}
      </div>
    );
  }

  /* Radio / checkbox groups */
  if (field.type === "radio" || field.type === "checkboxes") {
    const selected = Array.isArray(value) ? value : [value];
    const isRadio = field.type === "radio";
    return (
      <fieldset
        className="min-w-0 sm:col-span-2"
        aria-describedby={describedBy}
        id={id}
        tabIndex={-1}
      >
        <legend className="text-[0.95rem] font-semibold text-navy">
          {field.label}
          {required}
        </legend>
        {help}
        <div className={cn("mt-3 grid gap-2.5", field.options.length > 4 && "sm:grid-cols-2")}>
          {field.options.map((opt) => {
            const checked = selected.includes(opt.value);
            return (
              <label
                key={opt.value}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 text-[0.95rem] transition-colors",
                  checked ? "border-navy bg-navy/[0.04] text-navy" : "border-navy/15 text-navy/80 hover:border-navy/35",
                  error && !checked && "border-red-300",
                )}
              >
                <input
                  type={isRadio ? "radio" : "checkbox"}
                  name={field.name}
                  value={opt.value}
                  checked={checked}
                  onBlur={onBlur}
                  onChange={(e) => {
                    if (isRadio) onChange(opt.value);
                    else {
                      const current = Array.isArray(value) ? value : [];
                      onChange(e.target.checked ? [...current, opt.value] : current.filter((v) => v !== opt.value));
                    }
                  }}
                  className="mt-0.5 size-[1.15rem] shrink-0 cursor-pointer accent-navy"
                />
                <span>{opt.label}</span>
              </label>
            );
          })}
        </div>
        {errorText}
      </fieldset>
    );
  }

  /* File upload */
  if (field.type === "file") {
    const file = parseFileValue(value);
    const choose = (f: File | undefined) => {
      if (!f) return;
      // Too large: don't read it, just record the size so validation explains why.
      if (f.size > field.maxSizeMB * 1024 * 1024) {
        onChange(JSON.stringify({ name: f.name, type: f.type, size: f.size, data: "" }));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result ?? "");
        const data = result.slice(result.indexOf(",") + 1);
        onChange(JSON.stringify({ name: f.name, type: f.type, size: f.size, data }));
      };
      reader.onerror = () => onChange("");
      reader.readAsDataURL(f);
    };
    return (
      <div className="sm:col-span-2">
        <label htmlFor={id} className="block text-[0.95rem] font-semibold text-navy">
          {field.label}
          {required}
        </label>
        {help}
        <div className="mt-2">
          {file ? (
            <div
              className={cn(
                "flex items-center gap-3 rounded-xl border bg-mist/60 px-4 py-3",
                error ? "border-red-400" : "border-navy/15",
              )}
            >
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-navy text-gold">
                <FileText aria-hidden className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium text-navy">{file.name}</span>
                <span className="block text-xs text-navy/60">{formatBytes(file.size)}</span>
              </span>
              <button
                type="button"
                onClick={() => onChange("")}
                className="inline-flex size-9 items-center justify-center rounded-full text-navy/60 transition hover:bg-navy/5 hover:text-navy"
              >
                <X aria-hidden className="size-4" />
                <span className="sr-only">Remove {file.name}</span>
              </button>
            </div>
          ) : (
            <label
              htmlFor={id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                choose(e.dataTransfer.files?.[0]);
              }}
              className={cn(
                "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-6 py-8 text-center transition-colors",
                error ? "border-red-300 bg-red-50/40" : "border-navy/15 hover:border-navy/40 hover:bg-mist/50",
              )}
            >
              <Upload aria-hidden className="size-6 text-gold-ink" />
              <span className="font-medium text-navy">
                Click to upload <span className="font-normal text-navy/60">or drag and drop</span>
              </span>
              <span className="text-xs text-navy/50">
                {field.accept.replace(/\./g, "").toUpperCase().split(",").join(", ")} · max {field.maxSizeMB} MB
              </span>
            </label>
          )}
          <input
            id={id}
            name={field.name}
            type="file"
            accept={field.accept}
            onChange={(e) => {
              choose(e.target.files?.[0]);
              e.target.value = ""; // allow choosing the same file again after removing it
            }}
            onBlur={onBlur}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            aria-required={field.required}
            className="sr-only"
          />
        </div>
        {errorText}
      </div>
    );
  }

  /* Text-like inputs */
  const common = {
    id,
    name: field.name,
    onBlur,
    "aria-invalid": !!error,
    "aria-describedby": describedBy,
    "aria-required": field.required,
    placeholder: field.placeholder,
    autoComplete: field.autoComplete,
  };

  return (
    <div className={cn(wide && "sm:col-span-2")}>
      <label htmlFor={id} className="block text-[0.95rem] font-semibold text-navy">
        {field.label}
        {required}
      </label>
      {help}
      <div className="mt-2">
        {field.type === "textarea" ? (
          <>
            <textarea
              {...common}
              rows={field.rows ?? 5}
              value={String(value)}
              maxLength={field.maxLength}
              onChange={(e) => onChange(e.target.value)}
              className={cn(fieldBase, borderClass, "resize-y")}
            />
            {(field.minLength || field.maxLength) && (
              <p className="mt-1.5 text-right text-xs text-navy/50" aria-hidden>
                {String(value).trim().length}
                {field.maxLength ? ` / ${field.maxLength}` : ""}
                {field.minLength ? ` · minimum ${field.minLength}` : ""}
              </p>
            )}
          </>
        ) : field.type === "select" ? (
          <select
            {...common}
            value={String(value)}
            onChange={(e) => onChange(e.target.value)}
            className={cn(fieldBase, borderClass, "appearance-none bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-10", !value && "text-navy/45")}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23101D35' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="">Select…</option>
            {field.options.map((o) => (
              <option key={o.value} value={o.value} className="text-navy">
                {o.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            {...common}
            type={field.type}
            value={String(value)}
            maxLength={field.maxLength}
            inputMode={field.type === "email" ? "email" : field.type === "tel" ? "tel" : undefined}
            onChange={(e) => onChange(e.target.value)}
            className={cn(fieldBase, borderClass)}
          />
        )}
      </div>
      {errorText}
    </div>
  );
}
