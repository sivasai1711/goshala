"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays } from "lucide-react";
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
  visitSchema,
  visitorGroups,
  type VisitFormValues,
} from "@/lib/validation";

const groupOptions = visitorGroups.map((group) => ({ value: group, label: group }));
const timeOptions = [
  { value: "Morning (7–11 am)", label: "Morning (7–11 am)" },
  { value: "Evening (4–6:30 pm)", label: "Evening (4–6:30 pm)" },
];

export function VisitForm() {
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<VisitFormValues>({
    resolver: zodResolver(visitSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "Morning (7–11 am)",
      groupSize: 2,
      groupType: "Family",
      needs: "",
      consent: false,
    },
  });

  const onSubmit = async (values: VisitFormValues) => {
    // TODO: connect backend / visitor booking calendar. This demo sends nothing.
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSubmitted(true);
    showToast({
      title: `Thank you, ${values.name.split(" ")[0]}`,
      description: "Demo only — no booking was created. Please call before travelling.",
    });
  };

  if (submitted) {
    return (
      <FormSuccess
        title="We would love to see you."
        description="This demo form did not create a booking. For a real visit, call +91 98765 43210 before travelling so a caretaker can meet you at the gate."
        onReset={() => {
          setSubmitted(false);
          reset();
        }}
        resetLabel="Plan another visit"
      />
    );
  }

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form__grid form__grid--2">
        <InputField
          id="visit-name"
          label="Your name"
          placeholder="Your name"
          autoComplete="name"
          registration={register("name")}
          error={errors.name?.message}
        />
        <InputField
          id="visit-email"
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
          id="visit-phone"
          label="Phone"
          type="tel"
          placeholder="+91 98765 43210"
          autoComplete="tel"
          registration={register("phone")}
          error={errors.phone?.message}
        />
        <InputField
          id="visit-date"
          label="Preferred date"
          type="date"
          registration={register("date")}
          error={errors.date?.message}
        />
      </div>

      <div className="form__grid form__grid--2">
        <SelectField
          id="visit-time"
          label="Visiting window"
          registration={register("time")}
          error={errors.time?.message}
          options={timeOptions}
        />
        <InputField
          id="visit-size"
          label="Number of visitors"
          type="number"
          min={1}
          max={60}
          placeholder="2"
          registration={register("groupSize", { valueAsNumber: true })}
          error={errors.groupSize?.message}
        />
      </div>

      <SelectField
        id="visit-group"
        label="Visitor type"
        registration={register("groupType")}
        error={errors.groupType?.message}
        options={groupOptions}
      />

      <TextAreaField
        id="visit-needs"
        label="Accessibility or group requirements"
        placeholder="Wheelchair access, a school group, a language interpreter, or anything else we should prepare."
        rows={4}
        optional
        registration={register("needs")}
        error={errors.needs?.message}
      />

      <CheckboxField
        id="visit-consent"
        registration={register("consent")}
        error={errors.consent?.message}
      >
        I have read the visitor guidelines and agree to follow them. See the{" "}
        <Link href="/privacy-policy">privacy policy</Link>.
      </CheckboxField>

      <div className="form__actions">
        <button type="submit" className="btn btn--primary btn--lg" disabled={isSubmitting}>
          <CalendarDays aria-hidden="true" />
          {isSubmitting ? "Sending…" : "Request a visit"}
        </button>
        <p className="form__note">Demo form · no booking is created. Please call ahead.</p>
      </div>
    </form>
  );
}