"use client";

import { ArrowRight, Check } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { useToast } from "@/components/ui/Toast";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function NewsletterForm() {
  const fieldId = useId();
  const emailId = `${fieldId}-email`;
  const errorId = `${fieldId}-error`;
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();

    if (!value) {
      setError("Please enter your email address.");
      return;
    }
    if (!EMAIL_PATTERN.test(value)) {
      setError("Enter a valid email address.");
      return;
    }

    setError("");
    setIsSubmitting(true);
    // TODO: connect a newsletter service (Mailchimp, Brevo, etc.) with double opt-in.
    await new Promise((resolve) => setTimeout(resolve, 350));
    setSubscribed(true);
    setEmail("");
    setIsSubmitting(false);
    showToast({
      title: "You're on the list",
      description: `Demo only — a live site would email a confirmation to ${value}. No address was stored.`,
    });
  };

  return (
    <form className="footer-newsletter-form" onSubmit={onSubmit} noValidate>
      <label className="sr-only" htmlFor={emailId}>
        Email address for the monthly newsletter
      </label>
      <input
        id={emailId}
        type="email"
        autoComplete="email"
        className="input"
        placeholder="Your email address"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
          if (error) setError("");
          if (subscribed) setSubscribed(false);
        }}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? errorId : undefined}
        required
      />
      <button type="submit" className="btn btn--primary btn--sm" disabled={isSubmitting}>
        {subscribed ? (
          <>
            Subscribed <Check aria-hidden="true" />
          </>
        ) : (
          <>
            Join the herd <ArrowRight aria-hidden="true" />
          </>
        )}
      </button>
      {error ? (
        <span className="footer-newsletter-form__error" id={errorId} role="alert">
          {error}
        </span>
      ) : null}
    </form>
  );
}