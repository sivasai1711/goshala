"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  BadgeCheck,
  Check,
  Copy,
  Heart,
  Info,
  Landmark,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { CheckboxField, FormSuccess, InputField } from "@/components/forms/FormField";
import { useToast } from "@/components/ui/Toast";
import { donationPresets, monthlyImpact } from "@/data/donation";
import { images } from "@/data/images";
import { formatINR, siteConfig } from "@/lib/site";
import { donationSchema, type DonationFormValues, type DonationFrequency } from "@/lib/validation";

function frequencyLabel(frequency: DonationFrequency): string {
  return frequency === "monthly" ? "per month" : "one-time";
}

export function DonationWidget() {
  const { showToast } = useToast();
  const [customAmount, setCustomAmount] = useState(false);
  const [completed, setCompleted] = useState<{ amount: number; frequency: DonationFrequency } | null>(null);
  const {
    register,
    handleSubmit,
    control,
    setValue,
    clearErrors,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DonationFormValues>({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      amount: 1500,
      frequency: "one-time",
      name: "",
      email: "",
      phone: "",
      pan: "",
      consent: false,
    },
  });

  const amount = useWatch({ control, name: "amount" });
  const frequency = useWatch({ control, name: "frequency" });
  const selectedPreset = donationPresets.find((preset) => preset.amount === amount);
  const impactText = customAmount
    ? "Every contribution, at any amount, goes towards fodder, water and veterinary care."
    : (selectedPreset?.impact ?? "Your contribution supports daily cow care.");
  const monthlyChoice = monthlyImpact.find((item) => amount >= item.amount) ?? monthlyImpact[0];

  const choosePreset = (nextAmount: number) => {
    setCustomAmount(false);
    setValue("amount", nextAmount, { shouldValidate: true, shouldDirty: true });
    clearErrors("amount");
  };

  const chooseCustom = () => {
    setCustomAmount(true);
    if (amount < 100 || selectedPreset) {
      setValue("amount", 500, { shouldValidate: false, shouldDirty: true });
    }
    clearErrors("amount");
  };

  const onSubmit = async (values: DonationFormValues) => {
    // TODO: connect backend/payment gateway (Razorpay/Stripe), verify server-side, create 80G receipt.
    // This demo intentionally does not process or submit any payment details.
    await new Promise((resolve) => setTimeout(resolve, 650));
    setCompleted({ amount: values.amount, frequency: values.frequency });
    showToast({
      title: "A generous intention",
      description: "Demo only — no payment was taken and no data was sent.",
    });
  };

  const copyText = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast({ title: `${label} copied`, description: value });
    } catch {
      showToast({
        title: "Could not copy automatically",
        description: "Please select the details and copy them manually.",
      });
    }
  };

  return (
    <div className="donation-layout" id="give">
      <div className="donation-card">
        <div className="donation-card__top">
          <div>
            <h2 className="donation-card__title">Make a difference today</h2>
            <p className="donation-card__sub">Choose an amount that feels right. Every rupee is accounted for.</p>
          </div>
          <span className="secure-badge">
            <ShieldCheck aria-hidden="true" />
            Demo UI
          </span>
        </div>

        {completed ? (
          <FormSuccess
            title={`Thank you for your intention to give ${formatINR(completed.amount)} ${frequencyLabel(completed.frequency)}.`}
            description="This is a demonstration website, so no payment was processed and no donor details were submitted. In production, you would be redirected to a secure payment gateway and receive an 80G receipt by email."
            onReset={() => {
              setCompleted(null);
              reset();
              setCustomAmount(false);
            }}
            resetLabel="Make another selection"
          />
        ) : (
          <form className="form donation-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
              <legend className="sr-only">Choose a donation amount</legend>
              <div className="amount-grid">
                {donationPresets.map((preset) => {
                  const isSelected = !customAmount && amount === preset.amount;
                  return (
                    <button
                      key={preset.amount}
                      type="button"
                      className={`amount-option${isSelected ? " is-selected" : ""}`}
                      onClick={() => choosePreset(preset.amount)}
                      aria-pressed={isSelected}
                    >
                      {preset.popular ? <span className="amount-option__badge">Popular</span> : null}
                      <strong>{formatINR(preset.amount)}</strong>
                      <span>{preset.impact}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  className={`amount-option${customAmount ? " is-selected" : ""}`}
                  onClick={chooseCustom}
                  aria-pressed={customAmount}
                >
                  <strong>Custom</strong>
                  <span>Enter any amount above ₹100</span>
                </button>
              </div>
            </fieldset>

            {customAmount ? (
              <div className="custom-amount">
                <label className="field__label" htmlFor="donation-amount">
                  Your amount (₹)
                </label>
                <span className="custom-amount__symbol" aria-hidden="true">
                  ₹
                </span>
                <input
                  id="donation-amount"
                  type="number"
                  inputMode="numeric"
                  min={100}
                  max={500000}
                  step={1}
                  className="input"
                  aria-invalid={errors.amount ? "true" : undefined}
                  aria-describedby={errors.amount ? "donation-amount-error" : "donation-amount-hint"}
                  {...register("amount", { valueAsNumber: true })}
                />
                <p className="field__hint" id="donation-amount-hint">
                  For donations above ₹5,00,000, please contact us directly.
                </p>
                {errors.amount ? (
                  <p className="field__error" id="donation-amount-error" role="alert">
                    {errors.amount.message}
                  </p>
                ) : null}
              </div>
            ) : null}

            <div>
              <span className="field__label">Giving frequency</span>
              <div className="radio-group" style={{ marginBlockStart: "0.4rem" }}>
                <label className="radio-pill">
                  <input type="radio" value="one-time" {...register("frequency")} />
                  <span>One-time gift</span>
                </label>
                <label className="radio-pill">
                  <input type="radio" value="monthly" {...register("frequency")} />
                  <span>Monthly seva</span>
                </label>
              </div>
            </div>

            <div className="donation-impact">
              <Sparkles aria-hidden="true" />
              <p>
                <strong>{impactText}</strong>{" "}
                {frequency === "monthly"
                  ? `As a monthly gift, ${formatINR(amount || 0)} supports ${monthlyChoice?.label ?? "the herd's daily care"}.`
                  : "Your one-time gift will be allocated to the area of greatest need."}
              </p>
            </div>

            <div className="donation-fields">
              <p className="donation-fields__divider">Your details</p>

              <div className="form__grid form__grid--2">
                <InputField
                  id="donor-name"
                  label="Full name"
                  placeholder="Name as you would like it on the receipt"
                  autoComplete="name"
                  registration={register("name")}
                  error={errors.name?.message}
                />
                <InputField
                  id="donor-email"
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  registration={register("email")}
                  error={errors.email?.message}
                />
              </div>

              <div className="form__grid form__grid--2">
                <InputField
                  id="donor-phone"
                  label="Phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  autoComplete="tel"
                  registration={register("phone")}
                  error={errors.phone?.message}
                />
                <InputField
                  id="donor-pan"
                  label="PAN"
                  placeholder="ABCDE1234F"
                  optional
                  autoComplete="off"
                  registration={register("pan")}
                  error={errors.pan?.message}
                  hint="Required only for an 80G receipt."
                />
              </div>

              <CheckboxField
                id="donor-consent"
                registration={register("consent")}
                error={errors.consent?.message}
              >
                I agree to the <Link href="/terms">donation terms</Link> and{" "}
                <Link href="/privacy-policy">privacy policy</Link>. I understand this is a demo and
                no payment will be collected.
              </CheckboxField>

              <div className="form__actions">
                <button type="submit" className="btn btn--primary btn--lg" disabled={isSubmitting}>
                  <Heart aria-hidden="true" />
                  {isSubmitting
                    ? "Preparing…"
                    : `Continue to donate ${formatINR(Number.isFinite(amount) ? amount : 0)}`}
                </button>
                <p className="form__note">
                  <BadgeCheck aria-hidden="true" style={{ width: "0.9rem", height: "0.9rem", display: "inline", verticalAlign: "-2px" }} />{" "}
                  Secure gateway placeholder · 80G receipts in production
                </p>
              </div>
            </div>
          </form>
        )}
      </div>

      <aside className="donation-side" aria-label="Other ways to give">
        <div className="payment-card">
          <h3 className="payment-card__title">
            <Wallet aria-hidden="true" />
            Scan &amp; give via UPI
          </h3>
          <div className="upi-panel">
            <div className="upi-qr">
              <Image src={images.qr.src} alt={images.qr.alt} fill sizes="120px" unoptimized />
            </div>
            <div className="upi-copy">
              <strong>{siteConfig.name}</strong>
              <span>Use any UPI app to scan the placeholder code.</span>
              <span className="upi-id">{siteConfig.upi.id}</span>
              <button type="button" className="copy-button" onClick={() => copyText(siteConfig.upi.id, "UPI ID")}>
                <Copy aria-hidden="true" />
                Copy UPI ID
              </button>
            </div>
          </div>
          <p className="form__note" style={{ marginBlockStart: "0.65rem" }}>
            The QR shown is a placeholder. Replace it with the trust&apos;s verified payment QR before launch.
          </p>
        </div>

        <div className="payment-card">
          <h3 className="payment-card__title">
            <Landmark aria-hidden="true" />
            Bank transfer
          </h3>
          <dl className="bank-details">
            <div>
              <dt>Account name</dt>
              <dd>{siteConfig.bank.accountName}</dd>
            </div>
            <div>
              <dt>Account number</dt>
              <dd>{siteConfig.bank.accountNumber}</dd>
            </div>
            <div>
              <dt>IFSC</dt>
              <dd>{siteConfig.bank.ifsc}</dd>
            </div>
            <div>
              <dt>Bank</dt>
              <dd>{siteConfig.bank.bankName}, {siteConfig.bank.branch}</dd>
            </div>
          </dl>
          <button
            type="button"
            className="copy-button"
            style={{ marginBlockStart: "0.6rem" }}
            onClick={() => copyText(siteConfig.bank.accountNumber, "Account number")}
          >
            <Copy aria-hidden="true" />
            Copy account number
          </button>
        </div>

        <div className="tax-note">
          <strong>80G tax benefit.</strong> Eligible Indian donors can claim a deduction under Section 80G.
          Our registration number is a placeholder until verified: {siteConfig.registration.eightyG}.
          Please consult your tax adviser.
        </div>

        <div className="trust-badges">
          <span className="tag tag--outline">
            <ShieldCheck aria-hidden="true" style={{ width: "0.75rem", height: "0.75rem" }} />
            12A registered
          </span>
          <span className="tag tag--outline">
            <Check aria-hidden="true" style={{ width: "0.75rem", height: "0.75rem" }} />
            Annual reports public
          </span>
        </div>

        <div className="note">
          <Info aria-hidden="true" />
          <p>
            This page is a frontend demonstration. No payment gateway is connected and no card,
            UPI or bank details are collected. See our{" "}
            <Link href="/transparency" className="link-inline">
              transparency page
            </Link>{" "}
            for how a production donation flow would be handled.
          </p>
        </div>

        <div className="sidebar-card">
          <h3>Prefer to give offline?</h3>
          <p>
            Call <a href={`tel:${siteConfig.contact.phoneHref}`}>{siteConfig.contact.phoneDisplay}</a> or email{" "}
            <a href={`mailto:${siteConfig.contact.donorEmail}`}>{siteConfig.contact.donorEmail}</a>. We can
            share bank details and a receipt by email.
          </p>
        </div>
      </aside>
    </div>
  );
}