"use client";

import { useEffect, useRef, useState } from "react";
import { VARIANTS, type Variant } from "@/lib/variants";

type Key = Variant["key"];
type Errors = Partial<Record<"name" | "email" | "expression", string>>;

const EXPRESSIONS = [VARIANTS.nocturne, VARIANTS.ivoire, VARIANTS.celeste];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Cards elsewhere on the page call this to pre-select an expression. */
export const EXPRESSION_EVENT = "ondine:expression";

// A demo form: it validates and confirms locally, and sends nothing anywhere.
export function EnquiryForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [expression, setExpression] = useState<Key | "">("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<{ name: string; expression: string } | null>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const refocusForm = useRef(false);

  useEffect(() => {
    const onPick = (e: Event) => {
      const key = (e as CustomEvent<Key>).detail;
      if (key in VARIANTS) {
        setExpression(key);
        setErrors((er) => ({ ...er, expression: undefined }));
        setSent(null);
      }
    };
    window.addEventListener(EXPRESSION_EVENT, onPick);
    return () => window.removeEventListener(EXPRESSION_EVENT, onPick);
  }, []);

  useEffect(() => {
    if (sent) successRef.current?.focus();
    else if (refocusForm.current) {
      // The "Write another enquiry" button unmounted; give focus back to the form.
      refocusForm.current = false;
      formRef.current?.querySelector<HTMLElement>("#enq-name")?.focus();
    }
  }, [sent]);

  function validate(): Errors {
    const e: Errors = {};
    if (!name.trim()) e.name = "Please tell us your name.";
    if (!email.trim()) e.email = "We need an email address to reply.";
    else if (!EMAIL.test(email.trim())) e.email = "That email address doesn't look quite right.";
    if (!expression) e.expression = "Choose the expression you'd like to discuss.";
    return e;
  }

  function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const first = (Object.keys(e) as (keyof Errors)[])[0];
    if (first) {
      const el = formRef.current?.querySelector<HTMLElement>(first === "expression" ? "input[name=expression]" : `#enq-${first}`);
      el?.focus();
      return;
    }
    setSent({ name: name.trim().split(/\s+/)[0], expression: VARIANTS[expression as Key].name });
  }

  function reset() {
    setName("");
    setEmail("");
    setExpression("");
    setMessage("");
    setErrors({});
    refocusForm.current = true;
    setSent(null);
  }

  if (sent) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="border border-gold/30 bg-black/20 p-8 outline-none sm:p-12"
      >
        <p className="eyebrow text-gold">Enquiry received</p>
        <p className="display mt-6 text-4xl leading-tight text-cream sm:text-5xl">
          Thank you, <em>{sent.name}.</em>
        </p>
        <p className="mt-6 max-w-md text-[15px] leading-relaxed text-cream/75">
          Your note about the {sent.expression} is with the atelier. A watchmaker, not an assistant, will reply within one business day to arrange a private viewing or a call.
        </p>
        <p className="mt-6 text-[12px] text-cream/45">This is a design demo: nothing was sent or stored.</p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 inline-flex min-h-11 items-center border-b border-gold/40 text-sm text-cream transition hover:border-gold"
        >
          Write another enquiry
        </button>
      </div>
    );
  }

  const field =
    "mt-2 block w-full border-0 border-b bg-transparent px-0 py-3 text-[16px] text-cream placeholder:text-cream/30 transition focus:border-gold focus:outline-none focus:ring-0";
  const border = (bad?: string) => (bad ? "border-[#e59a8a]" : "border-cream/25");

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-label="Private enquiry" className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className="eyebrow text-cream/70">
            Your name
          </label>
          <input
            id="enq-name"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((er) => ({ ...er, name: undefined }));
            }}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "enq-name-err" : undefined}
            className={`${field} ${border(errors.name)}`}
          />
          {errors.name && <p id="enq-name-err" className="mt-2 text-[13px] text-[#f0b3a6]">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="enq-email" className="eyebrow text-cream/70">
            Email
          </label>
          <input
            id="enq-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((er) => ({ ...er, email: undefined }));
            }}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "enq-email-err" : undefined}
            className={`${field} ${border(errors.email)}`}
          />
          {errors.email && <p id="enq-email-err" className="mt-2 text-[13px] text-[#f0b3a6]">{errors.email}</p>}
        </div>
      </div>

      <fieldset aria-describedby={errors.expression ? "enq-exp-err" : undefined}>
        <legend className="eyebrow text-cream/70">Which expression</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {EXPRESSIONS.map((v) => {
            const on = expression === v.key;
            return (
              <label
                key={v.key}
                className={`relative flex min-h-14 cursor-pointer items-center gap-3 border px-4 py-3 transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold ${
                  on ? "border-gold bg-gold/10" : errors.expression ? "border-[#e59a8a]/70" : "border-cream/20 hover:border-cream/45"
                }`}
              >
                <input
                  type="radio"
                  name="expression"
                  value={v.key}
                  checked={on}
                  onChange={() => {
                    setExpression(v.key);
                    setErrors((er) => ({ ...er, expression: undefined }));
                  }}
                  className="sr-only"
                />
                <span
                  aria-hidden
                  className="h-5 w-5 shrink-0 rounded-full border border-cream/30"
                  style={{ background: `radial-gradient(circle at 40% 35%, ${v.dial[0]}, ${v.dial[1]})` }}
                />
                <span>
                  <span className="display block text-xl leading-none text-cream">{v.name}</span>
                  <span className="mt-1 block text-[11px] text-cream/55">{v.line.split(" · ")[0]}</span>
                </span>
              </label>
            );
          })}
        </div>
        {errors.expression && <p id="enq-exp-err" className="mt-2 text-[13px] text-[#f0b3a6]">{errors.expression}</p>}
      </fieldset>

      <div>
        <label htmlFor="enq-message" className="eyebrow text-cream/70">
          A note for the atelier <span className="normal-case tracking-normal text-cream/40">(optional)</span>
        </label>
        <textarea
          id="enq-message"
          name="message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Wrist size, an engraving, a date you have in mind…"
          className={`${field} ${border()} resize-none`}
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-gold px-8 text-sm font-medium text-bordeaux-deep transition hover:bg-gold-light"
        >
          Send private enquiry <span aria-hidden className="text-[0.7rem]">↗</span>
        </button>
        <p className="text-[12px] leading-relaxed text-cream/50 sm:max-w-[16rem] sm:text-right">
          We reply within one business day. Your details are used for this enquiry only.
        </p>
      </div>
    </form>
  );
}
