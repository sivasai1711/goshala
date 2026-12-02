"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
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
import {
  contactSchema,
  contactSubjects,
  type ContactFormValues,
} from "@/lib/validation";

const subjectOptions = contactSubjects.map((subject) => ({ value: subject, label: subject }));

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "General enquiry",
      message: "",
      consent: false,
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    // TODO: connect backend / email service. This demo intentionally sends nothing.
    await new Promise((resolve) => setTimeout(resolve, 450));
    setSubmitted(true);
    showToast({
      title: `Thank you, ${values.name.split(" ")[0]}`,
      description: "Demo only — your message has not been sent anywhere.",
    });
  };

  if (submitted) {
    return (
      <FormSuccess
        title="Your message is ready for the real world."
        description="This is a frontend demo, so nothing was submitted. In production, your message would reach the goshala team and you would receive a reply within two working days."
        onReset={() => {
          setSubmitted(false);
          reset();
        }}
        resetLabel="Write another message"
      />
    );
  }

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form__grid form__grid--2">
        <InputField
          id="contact-name"
          label="Your name"
          placeholder="e.g. Meera Krishnan"
          autoComplete="name"
          registration={register("name")}
          error={errors.name?.message}
        />
        <InputField
          id="contact-email"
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
          id="contact-phone"
          label="Phone"
          type="tel"
          placeholder="+91 98765 43210"
          autoComplete="tel"
          optional
          registration={register("phone")}
          error={errors.phone?.message}
        />
        <SelectField
          id="contact-subject"
          label="What is this about?"
          registration={register("subject")}
          error={errors.subject?.message}
          options={subjectOptions}
        />
      </div>

      <TextAreaField
        id="contact-message"
        label="Your message"
        placeholder="A little context helps us route your email to the right person."
        rows={6}
        registration={register("message")}
        error={errors.message?.message}
        hint="Please do not share sensitive medical or financial information here."
      />

      <CheckboxField
        id="contact-consent"
        registration={register("consent")}
        error={errors.consent?.message}
      >
        I agree that my details may be used to respond to this enquiry, as described in the{" "}
        <Link href="/privacy-policy">privacy policy</Link>.
      </CheckboxField>

      <div className="form__actions">
        <button type="submit" className="btn btn--primary btn--lg" disabled={isSubmitting}>
          <Send aria-hidden="true" />
          {isSubmitting ? "Sending…" : "Send message"}
        </button>
        <p className="form__note">Demo form · no data is transmitted or stored.</p>
      </div>
    </form>
  );
}