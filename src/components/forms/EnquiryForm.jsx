"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Copy, Mail, Phone } from "lucide-react";
import { ORG_NAME, contact } from "@/content/site";
import "@/components/ui/Button.css";
import "./forms.css";

const ENDPOINT = "https://api.web3forms.com/submit";

// The Web3Forms access key. See README.md, "Turn the forms on".
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const rules = {
  phone: (value) =>
    value.replace(/\D/g, "").length < 10 || !/^[\d\s+()-]+$/.test(value)
      ? "Enter a phone number with at least 10 digits."
      : "",
  email: (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ? ""
      : "Enter an email address like name@example.com.",
};

function checkField(field, value) {
  if (!value) return field.required ? field.missing : "";
  return rules[field.type === "tel" ? "phone" : field.type]?.(value) ?? "";
}

/**
 * A form that sends to Web3Forms and then opens the thank-you page.
 * If it cannot send, it says so and offers email and phone instead.
 */
export default function EnquiryForm({ subject, fields, consent, submitLabel }) {
  const router = useRouter();
  const formRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | failed | not-connected
  const [details, setDetails] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "sending") return;

    const data = new FormData(formRef.current);
    const values = {};
    const nextErrors = {};

    for (const field of fields) {
      const value = data
        .getAll(field.name)
        .map((item) => item.trim())
        .filter(Boolean)
        .join(", ");
      const error = checkField(field, value);
      if (error) nextErrors[field.name] = error;
      if (value) values[field.name] = value;
    }
    if (!data.get("consent")) {
      nextErrors.consent = "Tick this box so we can contact you.";
    }

    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      setStatus("idle");
      formRef.current.querySelector(`[name="${firstError}"]`)?.focus();
      return;
    }

    setCopied(false);
    setDetails(
      fields
        .filter((field) => values[field.name])
        .map((field) => `${field.label}: ${values[field.name]}`)
        .join("\n")
    );

    if (!ACCESS_KEY) {
      setStatus("not-connected");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `${subject}: ${values.name}`,
          botcheck: data.get("botcheck") === "on",
          ...values,
        }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error("Not sent");
      formRef.current?.reset();
      setStatus("idle");
      router.push("/thank-you");
    } catch {
      setStatus("failed");
    }
  }

  async function copyDetails() {
    try {
      await navigator.clipboard.writeText(details);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(details)}`;
  const notSent = status === "failed" || status === "not-connected";

  return (
    <form ref={formRef} className="form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        {fields.map((field) => (
          <Field key={field.name} field={field} error={errors[field.name]} />
        ))}
      </div>

      {/* Hidden from people. Bots tick it and Web3Forms drops the message. */}
      <input
        type="checkbox"
        name="botcheck"
        className="form-bot"
        tabIndex={-1}
        aria-hidden="true"
      />

      <div className="form-consent">
        <label className="form-check">
          <input
            type="checkbox"
            name="consent"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
          />
          <span>{consent}</span>
        </label>
        <FieldError id="consent-error" message={errors.consent} />
      </div>

      <button type="submit" className="button button-solid" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : submitLabel}
        <ArrowRight size={18} aria-hidden="true" />
      </button>

      <div role="alert">
        {notSent && (
          <div className="form-notice">
            <h3>Your details have not been sent</h3>
            <p>
              {status === "not-connected"
                ? "This form is not connected yet."
                : "Something went wrong while sending. Check your internet connection and try again."}{" "}
              You can also reach {ORG_NAME} directly. What you typed is still
              here.
            </p>
            <div className="form-notice-actions">
              <a href={mailto}>
                <Mail size={17} aria-hidden="true" /> Send by email
              </a>
              <a href={contact.phoneHref}>
                <Phone size={17} aria-hidden="true" /> Call {contact.phone}
              </a>
              <button type="button" onClick={copyDetails}>
                {copied ? (
                  <Check size={17} aria-hidden="true" />
                ) : (
                  <Copy size={17} aria-hidden="true" />
                )}
                {copied ? "Copied" : "Copy my details"}
              </button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}

function FieldError({ id, message }) {
  return message ? (
    <p id={id} className="form-error">
      {message}
    </p>
  ) : null;
}

function Field({ field, error }) {
  const { name, label, type, required, options, hint, wide, autoComplete } = field;
  const id = `field-${name}`;
  const errorId = `${id}-error`;
  const className = `form-field ${wide ? "form-field-wide" : ""}`;
  const shared = {
    name,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
  };
  const labelText = (
    <>
      {label}
      {!required && <span className="form-optional"> (optional)</span>}
    </>
  );

  if (type === "choices") {
    return (
      <fieldset className={className}>
        <legend>{labelText}</legend>
        <div className="form-choices">
          {options.map((option) => (
            <label key={option}>
              <input type="checkbox" value={option} {...shared} />
              <span>{option}</span>
            </label>
          ))}
        </div>
        <FieldError id={errorId} message={error} />
      </fieldset>
    );
  }

  return (
    <div className={className}>
      <label htmlFor={id}>{labelText}</label>
      {type === "select" && (
        <select id={id} defaultValue="" {...shared}>
          <option value="">Choose one</option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      )}
      {type === "textarea" && (
        <textarea id={id} rows={5} maxLength={2000} placeholder={hint} {...shared} />
      )}
      {["text", "tel", "email"].includes(type) && (
        <input
          id={id}
          type={type}
          maxLength={150}
          required={required}
          autoComplete={autoComplete}
          {...shared}
        />
      )}
      <FieldError id={errorId} message={error} />
    </div>
  );
}
