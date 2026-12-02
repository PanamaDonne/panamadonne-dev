"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  composeInquiry,
  emptyInquiry,
  validateInquiry,
  type ComposedInquiry,
  type Inquiry,
  type InquiryErrors,
  type InquiryField,
} from "@/lib/inquiry";
import { site } from "@/lib/site";

const fieldOrder: InquiryField[] = ["name", "email"];

const controlClass = "h-12 px-3 text-base md:text-base";

export function ContactForm() {
  const [inquiry, setInquiry] = useState<Inquiry>(emptyInquiry);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [ready, setReady] = useState<ComposedInquiry | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  function update<K extends keyof Inquiry>(key: K, value: Inquiry[K]) {
    const next = { ...inquiry, [key]: value };
    setInquiry(next);
    setReady(null);
    setCopied(false);
    setCopyFailed(false);
    if (submitted) {
      setErrors(validateInquiry(next));
    }
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    const nextErrors = validateInquiry(inquiry);
    setErrors(nextErrors);
    const composed = composeInquiry(inquiry, site.email);
    if (!composed) {
      setReady(null);
      const firstInvalid = fieldOrder.find((field) => nextErrors[field]);
      if (firstInvalid) {
        document.getElementById(`field-${firstInvalid}`)?.focus();
      }
      return;
    }
    setReady(composed);
    window.location.href = composed.href;
  }

  async function onCopy() {
    if (!ready) {
      return;
    }
    const note = `To: ${ready.to}\nSubject: ${ready.subject}\n\n${ready.body}`;
    try {
      await navigator.clipboard.writeText(note);
      setCopied(true);
      setCopyFailed(false);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="field-name" className="min-h-11 items-end">
          Name
        </Label>
        <Input
          id="field-name"
          name="name"
          autoComplete="name"
          value={inquiry.name}
          onChange={(event) => update("name", event.target.value)}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "field-name-error" : undefined}
          className={controlClass}
        />
        {errors.name ? (
          <p id="field-name-error" className="text-sm text-stamp">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="field-email" className="min-h-11 items-end">
          Email
        </Label>
        <Input
          id="field-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={inquiry.email}
          onChange={(event) => update("email", event.target.value)}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "field-email-error" : undefined}
          className={controlClass}
        />
        {errors.email ? (
          <p id="field-email-error" className="text-sm text-stamp">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="field-company" className="min-h-11 items-end">
          Company, if you have one
        </Label>
        <Input
          id="field-company"
          name="company"
          autoComplete="organization"
          value={inquiry.company}
          onChange={(event) => update("company", event.target.value)}
          className={controlClass}
        />
      </div>

      {submitted && errorCount > 0 ? (
        <p role="alert" className="text-sm text-stamp">
          {errorCount === 1
            ? "One field needs a change before I can read this."
            : `${errorCount} fields need a change before I can read this.`}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" className="h-12 px-5 text-base">
          Send
        </Button>
      </div>

      {ready ? (
        <div className="grid gap-4 border border-border bg-card p-4" aria-live="polite">
          <div>
            <p className="text-sm font-medium">The note is ready.</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Your email app should be open. If it stayed closed, use the
              button again or copy the note.
            </p>
          </div>
          <pre className="max-h-64 overflow-auto border border-border bg-background p-3 text-sm whitespace-pre-wrap">
            {`To: ${ready.to}\nSubject: ${ready.subject}\n\n${ready.body}`}
          </pre>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              nativeButton={false}
              render={<a href={ready.href} />}
              className="h-12 px-5 text-base"
            >
              Open email again
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-12 px-5 text-base"
              onClick={() => {
                void onCopy();
              }}
            >
              {copied ? "Copied" : "Copy the note"}
            </Button>
          </div>
          {copyFailed ? (
            <p role="alert" className="text-sm text-stamp">
              Select the note above and copy it. This browser blocked the
              clipboard.
            </p>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}
