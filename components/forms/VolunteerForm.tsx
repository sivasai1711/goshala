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
  availabilityOptions,
  volunteerRoles,
  volunteerSchema,
  type VolunteerFormValues,
} from "@/lib/validation";

const roleOptions = volunteerRoles.map((role) => ({ value: role, label: role }));
const availabilitySelectOptions = availabilityOptions.map((option) => ({ value: option, label: option }));

export function VolunteerForm() {
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<VolunteerFormValues>({
    resolver: zodResolver(volunteerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      role: "Community feeding",
      availability: "Weekday mornings",
      city: "",
      experience: "",
      consent: false,
    },
  });

  const onSubmit = async (values: VolunteerFormValues) => {
    // TODO: connect backend / volunteer coordination CRM. This demo sends nothing.
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSubmitted(true);
    showToast({
      title: `Welcome, ${values.name.split(" ")[0]}`,
      description: "Demo only — your volunteer form was not submitted.",
    });
  };

  if (submitted) {
    return (
      <FormSuccess
        title="Thank you for raising your hand."
        description="This is a demo form and no application was sent. In production, our volunteer coordinator would contact you with the next induction date."
        onReset={() => {
          setSubmitted(false);
          reset();
        }}
        resetLabel="Submit another application"
      />
    );
  }

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form__grid form__grid--2">
        <InputField
          id="volunteer-name"
          label="Full name"
          placeholder="Your name"
          autoComplete="name"
          registration={register("name")}
          error={errors.name?.message}
        />
        <InputField
          id="volunteer-email"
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
          id="volunteer-phone"
          label="Phone / WhatsApp"
          type="tel"
          placeholder="+91 98765 43210"
          autoComplete="tel"
          registration={register("phone")}
          error={errors.phone?.message}
        />
        <InputField
          id="volunteer-city"
          label="City"
          placeholder="Hyderabad"
          autoComplete="address-level2"
          registration={register("city")}
          error={errors.city?.message}
        />
      </div>

      <div className="form__grid form__grid--2">
        <SelectField
          id="volunteer-role"
          label="Preferred role"
          registration={register("role")}
          error={errors.role?.message}
          options={roleOptions}
        />
        <SelectField
          id="volunteer-availability"
          label="Usual availability"
          registration={register("availability")}
          error={errors.availability?.message}
          options={availabilitySelectOptions}
        />
      </div>

      <TextAreaField
        id="volunteer-experience"
        label="Anything we should know?"
        placeholder="Tell us about prior animal-handling experience, accessibility needs, or a skill you would like to offer."
        rows={4}
        optional
        registration={register("experience")}
        error={errors.experience?.message}
      />

      <CheckboxField
        id="volunteer-consent"
        registration={register("consent")}
        error={errors.consent?.message}
      >
        I have read the safety guidelines and agree to follow them during my visits. See the{" "}
        <Link href="/privacy-policy">privacy policy</Link> for how details are handled.
      </CheckboxField>

      <div className="form__actions">
        <button type="submit" className="btn btn--primary btn--lg" disabled={isSubmitting}>
          <Send aria-hidden="true" />
          {isSubmitting ? "Sending…" : "Apply to volunteer"}
        </button>
        <p className="form__note">Demo form · no data is transmitted or stored.</p>
      </div>
    </form>
  );
}