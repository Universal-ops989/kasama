import { NextResponse } from "next/server";
import { allFields, forms, HONEYPOT_FIELD, type FormId } from "@/lib/forms/definitions";
import { parseFileValue, sanitizeValues, toReadableLines, validateForm } from "@/lib/forms/validation";
import { siteConfig } from "@/config/site";

import nodemailer from "nodemailer";

/**
 * Form submission endpoint.
 *
 * DELIVERY
 * ────────
 * 1. Email (primary): when SMTP_HOST, SMTP_USER and SMTP_PASS are set, every
 *    validated submission is emailed to FORMS_TO_EMAIL (defaults to the company
 *    address in src/config/site.ts). Reply-To is set to the visitor's email, so
 *    you can answer straight from your inbox.
 * 2. Webhook (optional): when FORMS_WEBHOOK_URL is set, the submission is also
 *    posted as JSON (Zapier, Make, n8n, a CRM...).
 *
 * A submission counts as delivered if at least one configured channel succeeds.
 * When nothing is configured the route responds 503 "not_configured" and the
 * form tells the visitor plainly that nothing was sent, offering email instead.
 */

export const runtime = "nodejs";

/** Text-only forms stay small; forms with uploads get room for the files (base64 adds ~37%). */
const BASE_BODY_BYTES = 50_000;
const MAX_BODY_BYTES =
  BASE_BODY_BYTES +
  Math.max(
    0,
    ...Object.values(forms).map((def) =>
      allFields(def).reduce((sum, f) => sum + (f.type === "file" ? Math.ceil(f.maxSizeMB * 1024 * 1024 * 1.4) : 0), 0),
    ),
  );

type Attachment = { field: string; filename: string; contentType: string; contentBase64: string };

type DeliveryPayload = {
  form: FormId;
  formName: string;
  site: string;
  submittedAt: string;
  /** Answers; file fields hold the file name only. */
  data: Record<string, string | string[]>;
  readable: string;
  /** Uploaded files (e.g. a resume), base64 encoded. */
  attachments: Attachment[];
};

type Outcome = "delivered" | "not_configured" | "failed";

const escapeHtml = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Strip CR/LF so visitor input can never inject extra email headers. */
const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ").trim();

async function sendEmail(payload: DeliveryPayload): Promise<Outcome> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return "not_configured";

  const port = Number(process.env.SMTP_PORT ?? 465);
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;
  const to = process.env.FORMS_TO_EMAIL?.trim() || siteConfig.email.general;
  const from = process.env.FORMS_FROM_EMAIL?.trim() || user;

  const name = oneLine(String(payload.data.fullName ?? ""));
  const email = oneLine(String(payload.data.email ?? ""));
  const subject = oneLine(`[${siteConfig.name}] New ${payload.formName}${name ? ` from ${name}` : ""}`);

  const rows = payload.readable
    .split("\n")
    .map((line) => {
      const i = line.indexOf(":");
      const label = i > -1 ? line.slice(0, i) : "";
      const value = i > -1 ? line.slice(i + 1).trim() : line;
      return `<tr><td style="padding:8px 12px;vertical-align:top;font-weight:600;color:#101D35;white-space:nowrap">${escapeHtml(label)}</td><td style="padding:8px 12px;color:#333;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`;
    })
    .join("");

  try {
    const transporter = nodemailer.createTransport({ host, port, secure, auth: { user, pass } });
    await transporter.sendMail({
      from: `"${siteConfig.name} Website" <${from}>`,
      to,
      ...(email ? { replyTo: name ? `"${name.replace(/"/g, "")}" <${email}>` : email } : {}),
      subject,
      attachments: payload.attachments.map((a) => ({
        filename: a.filename,
        content: Buffer.from(a.contentBase64, "base64"),
        contentType: a.contentType || undefined,
      })),
      text: `${payload.formName}\nSubmitted: ${payload.submittedAt}\nSite: ${payload.site}\n\n${payload.readable}`,
      html: `<div style="font-family:Arial,sans-serif;max-width:640px"><h2 style="color:#101D35">${escapeHtml(payload.formName)}</h2><p style="color:#666;font-size:13px">Submitted ${escapeHtml(payload.submittedAt)} via ${escapeHtml(payload.site)}</p><table style="border-collapse:collapse;width:100%;border-top:3px solid #F5B94C">${rows}</table></div>`,
    });
    return "delivered";
  } catch (err) {
    console.error("[inquiry] email delivery failed:", err);
    return "failed";
  }
}

async function sendWebhook(payload: DeliveryPayload): Promise<Outcome> {
  const url = process.env.FORMS_WEBHOOK_URL?.trim();
  if (!url) return "not_configured";

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.FORMS_WEBHOOK_TOKEN ? { Authorization: `Bearer ${process.env.FORMS_WEBHOOK_TOKEN}` } : {}),
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    });
    return res.ok ? "delivered" : "failed";
  } catch {
    return "failed";
  }
}

async function deliver(payload: DeliveryPayload): Promise<Outcome> {
  const results = await Promise.all([sendEmail(payload), sendWebhook(payload)]);
  if (results.includes("delivered")) return "delivered";
  if (results.every((r) => r === "not_configured")) return "not_configured";
  return "failed";
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, code: "too_large", message: "Submission is too large." }, { status: 413 });
  }

  let body: { formId?: string; data?: Record<string, unknown> };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, code: "bad_request", message: "Invalid request." }, { status: 400 });
  }

  const def = body.formId && body.formId in forms ? forms[body.formId as FormId] : null;
  if (!def) {
    return NextResponse.json({ ok: false, code: "bad_request", message: "Unknown form." }, { status: 400 });
  }

  // Bots fill hidden fields. Accept quietly and discard.
  const honeypot = body.data?.[HONEYPOT_FIELD];
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const values = sanitizeValues(def, body.data);
  const errors = validateForm(def, values);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, code: "invalid", message: "Please correct the highlighted fields.", errors },
      { status: 422 },
    );
  }

  // Separate uploaded files from the answers.
  const attachments: Attachment[] = [];
  const data: Record<string, string | string[]> = { ...values };
  for (const field of allFields(def)) {
    if (field.type !== "file") continue;
    const file = parseFileValue(values[field.name]);
    data[field.name] = file?.name ?? "";
    if (file) {
      attachments.push({
        field: field.name,
        filename: file.name.replace(/[\\/\r\n"]/g, "_"),
        contentType: file.type,
        contentBase64: file.data,
      });
    }
  }

  const result = await deliver({
    form: def.id,
    formName: def.name,
    site: siteConfig.url,
    submittedAt: new Date().toISOString(),
    data,
    readable: toReadableLines(def, values).join("\n"),
    attachments,
  });

  if (result === "not_configured") {
    return NextResponse.json(
      {
        ok: false,
        code: "not_configured",
        message: "Online submissions are not connected yet. Nothing was sent.",
      },
      { status: 503 },
    );
  }

  if (result === "failed") {
    return NextResponse.json(
      { ok: false, code: "delivery_failed", message: "We couldn't deliver your submission. Nothing was sent." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
