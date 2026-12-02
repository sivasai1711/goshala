"use client";

import { AlertCircle, CheckCircle2 } from "lucide-react";
import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

interface BaseFieldProps {
  id: string;
  label: string;
  registration: UseFormRegisterReturn;
  error?: string;
  hint?: string;
  optional?: boolean;
}

type InputFieldProps = BaseFieldProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "name" | "ref">;

export function InputField({
  id,
  label,
  registration,
  error,
  hint,
  optional,
  ...inputProps
}: InputFieldProps) {
  const describedBy = [error ? `${id}-error` : "", hint ? `${id}-hint` : ""].filter(Boolean).join(" ");

  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        <span>{label}</span>
        {optional ? <span className="field__optional">Optional</span> : null}
      </label>
      <input
        id={id}
        className="input"
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy || undefined}
        {...inputProps}
        {...registration}
      />
      {hint ? (
        <p className="field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="field__error" id={`${id}-error`} role="alert">
          <AlertCircle aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

type TextAreaFieldProps = BaseFieldProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id" | "name" | "ref">;

export function TextAreaField({
  id,
  label,
  registration,
  error,
  hint,
  optional,
  ...textareaProps
}: TextAreaFieldProps) {
  const describedBy = [error ? `${id}-error` : "", hint ? `${id}-hint` : ""].filter(Boolean).join(" ");

  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        <span>{label}</span>
        {optional ? <span className="field__optional">Optional</span> : null}
      </label>
      <textarea
        id={id}
        className="textarea"
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy || undefined}
        {...textareaProps}
        {...registration}
      />
      {hint ? (
        <p className="field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="field__error" id={`${id}-error`} role="alert">
          <AlertCircle aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps extends BaseFieldProps {
  options: readonly SelectOption[];
}

export function SelectField({
  id,
  label,
  registration,
  error,
  hint,
  optional,
  options,
}: SelectFieldProps) {
  const describedBy = [error ? `${id}-error` : "", hint ? `${id}-hint` : ""].filter(Boolean).join(" ");

  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        <span>{label}</span>
        {optional ? <span className="field__optional">Optional</span> : null}
      </label>
      <select
        id={id}
        className="select"
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy || undefined}
        {...registration}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {hint ? (
        <p className="field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="field__error" id={`${id}-error`} role="alert">
          <AlertCircle aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface CheckboxFieldProps {
  id: string;
  registration: UseFormRegisterReturn;
  error?: string;
  children: ReactNode;
}

export function CheckboxField({ id, registration, error, children }: CheckboxFieldProps) {
  return (
    <div className="field">
      <label className="checkbox" htmlFor={id}>
        <input
          id={id}
          type="checkbox"
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          {...registration}
        />
        <span>{children}</span>
      </label>
      {error ? (
        <p className="field__error" id={`${id}-error`} role="alert">
          <AlertCircle aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface FormSuccessProps {
  title: string;
  description: string;
  onReset?: () => void;
  resetLabel?: string;
}

export function FormSuccess({ title, description, onReset, resetLabel = "Send another" }: FormSuccessProps) {
  return (
    <div className="form-success" role="status" aria-live="polite">
      <CheckCircle2 aria-hidden="true" />
      <h3>{title}</h3>
      <p>{description}</p>
      {onReset ? (
        <button type="button" className="btn btn--secondary btn--sm" onClick={onReset}>
          {resetLabel}
        </button>
      ) : null}
    </div>
  );
}