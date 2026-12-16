"use client";

import { useState, type FormEvent } from "react";
import { cn } from "@/lib/cn";
import { buttonBase, buttonStyles } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";

type Field = "name" | "email" | "company" | "message" | "consent";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();

  if (name.length < 2) errors.name = "Indiquez votre nom (2 caractères minimum).";
  if (!EMAIL_PATTERN.test(email)) errors.email = "Indiquez une adresse e-mail valide.";
  if (message.length < 10) errors.message = "Votre message doit contenir au moins 10 caractères.";
  if (!data.get("consent")) errors.consent = "Votre accord est nécessaire pour traiter votre demande.";

  return errors;
}

const inputClasses =
  "mt-1.5 block w-full rounded-lg border px-3 py-2.5 text-sm placeholder:text-fg-subtle focus:border-blush-400 focus:outline-none";

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors = validate(new FormData(form));
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    const data = new FormData(form);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          company: data.get("company"),
          message: data.get("message"),
          consent: Boolean(data.get("consent")),
          website: data.get("website"),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-blush-400/30 bg-blush-500/10 p-8 text-center">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-blush-500 text-white">
          <Icon name="check" className="size-6" />
        </span>
        <p className="mt-4 text-lg font-semibold text-fg">Message envoyé</p>
        <p className="mt-1 text-sm text-fg-muted">
          Merci pour votre message, je vous réponds rapidement.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className={cn(buttonBase, buttonStyles.secondary, "mt-6")}
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  const describedBy = (field: Field) => (errors[field] ? `${field}-error` : undefined);
  const fieldError = (field: Field) =>
    errors[field] ? (
      <p id={`${field}-error`} className="mt-1 text-xs text-red-300">
        {errors[field]}
      </p>
    ) : null;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-line bg-surface-raised p-6 shadow-sm sm:p-8 lg:space-y-4 lg:p-6"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-fg">
            Nom <span aria-hidden>*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            className={cn(inputClasses, errors.name ? "border-red-400" : "border-line")}
          />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-fg">
            E-mail <span aria-hidden>*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            className={cn(inputClasses, errors.email ? "border-red-400" : "border-line")}
          />
          {fieldError("email")}
        </div>
      </div>

      <div>
        <label htmlFor="company" className="text-sm font-medium text-fg">
          Entreprise <span className="font-normal text-fg-subtle">(facultatif)</span>
        </label>
        <input
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          className={cn(inputClasses, "border-line")}
        />
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-fg">
          Message <span aria-hidden>*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          maxLength={2000}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy("message")}
          className={cn(inputClasses, "resize-y", errors.message ? "border-red-400" : "border-line")}
        />
        {fieldError("message")}
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-fg-muted">
          <input
            name="consent"
            type="checkbox"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={describedBy("consent")}
            className="mt-0.5 size-4 rounded border-line accent-blush-400"
          />
          <span>
            J&apos;accepte que mes données soient utilisées uniquement pour répondre à ma demande. Elles ne
            seront ni cédées ni utilisées à d&apos;autres fins.
          </span>
        </label>
        {fieldError("consent")}
      </div>

      {/* Champ piège anti-spam, invisible pour les visiteurs. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Ne pas remplir</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" ? (
        <p role="alert" className="text-sm text-red-300">
          L&apos;envoi a échoué. Réessayez dans un instant ou écrivez-moi via LinkedIn.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className={cn(buttonBase, buttonStyles.primary, "w-full sm:w-auto")}
      >
        {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
        <Icon name="send" className="size-4" />
      </button>
    </form>
  );
}
