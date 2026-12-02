"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { HeartHandshake } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  CheckboxField,
  FormSuccess,
  InputField,
  SelectField,
  TextAreaField,
} from "@/components/forms/FormField";
import { useToast } from "@/components/ui/Toast";
import { adoptionSchemas, adoptSchema, type AdoptFormValues } from "@/lib/validation";
import { cows } from "@/data/cows";

interface AdoptionFormProps {
  initialCow?: string;
}

const planOptions = adoptionSchemas.map((plan) => ({ value: plan, label: plan }));

export function AdoptionForm({ initialCow }: AdoptionFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();
  const cowOptions = [
    { value: "", label: "No preference — match me with a cow" },
    ...cows.map((cow) => ({
      value: cow.name,
      label: `${cow.name} — ${cow.breed}, ${cow.ageLabel}${cow.adoptionStatus === "Sponsored" ? " (currently sponsored)" : ""}`,
    })),
  ];

  const defaultCow = cows.find((cow) => cow.slug === initialCow)?.name ?? "";
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AdoptFormValues>({
    resolver: zodResolver(adoptSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      city: "",
      cowPreference: defaultCow,
      plan: "Adopt a Cow — ₹3,000/month",
      message: "",
      updates: true,
      consent: false,
    },
  });

  const onSubmit = async (values: AdoptFormValues) => {
    // TODO: connect backend / sponsorship management workflow. This demo sends nothing.
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSubmitted(true);
    showToast({
      title: `Thank you, ${values.name.split(" ")[0]}`,
      description: "Demo only — your adoption enquiry was not submitted.",
    });
  };

  if (submitted) {
    return (
      <FormSuccess
        title="You have taken the first step."
        description="This demo form did not send your details. In production, our adoption coordinator would call you within two working days to confirm the cow, plan, payment setup and 80G receipt."
        onReset={() => {
          setSubmitted(false);
          reset();
        }}
        resetLabel="Start another adoption"
      />
    );
  }

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form__grid form__grid--2">
        <InputField
          id="adopt-name"
          label="Full name"
          placeholder="Your name"
          autoComplete="name"
          registration={register("name")}
          error={errors.name?.message}
        />
        <InputField
          id="adopt-email"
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
          id="adopt-phone"
          label="Phone / WhatsApp"
          type="tel"
          placeholder="+91 98765 43210"
          autoComplete="tel"
          registration={register("phone")}
          error={errors.phone?.message}
        />
        <InputField
          id="adopt-city"
          label="City"
          placeholder="Hyderabad"
          autoComplete="address-level2"
          registration={register("city")}
          error={errors.city?.message}
        />
      </div>

      <div className="form__grid form__grid--2">
        <SelectField
          id="adopt-cow"
          label="Which cow would you like to sponsor?"
          registration={register("cowPreference")}
          error={errors.cowPreference?.message}
          options={cowOptions}
          hint="Already sponsored cows can still receive additional support or a place on the waiting list."
        />
        <SelectField
          id="adopt-plan"
          label="Sponsorship plan"
          registration={register("plan")}
          error={errors.plan?.message}
          options={planOptions}
        />
      </div>

      <TextAreaField
        id="adopt-message"
        label="Would you like to tell us anything?"
        placeholder="For example, a preferred start date, a gift dedication, or the name you would like on the certificate."
        rows={4}
        optional
        registration={register("message")}
        error={errors.message?.message}
      />

      <CheckboxField id="adopt-updates" registration={register("updates")}>
        Send me the monthly barn note and photographs of the cow I sponsor.
      </CheckboxField>

      <CheckboxField
        id="adopt-consent"
        registration={register("consent")}
        error={errors.consent?.message}
      >
        I understand this is a sponsorship from a distance — the cow stays at the goshala — and I
        agree to the <Link href="/terms">terms</Link> and <Link href="/privacy-policy">privacy policy</Link>.
      </CheckboxField>

      <div className="form__actions">
        <button type="submit" className="btn btn--primary btn--lg" disabled={isSubmitting}>
          <HeartHandshake aria-hidden="true" />
          {isSubmitting ? "Sending…" : "Start my sponsorship"}
        </button>
        <p className="form__note">Demo form · no payment is collected on this website.</p>
      </div>
    </form>
  );
}