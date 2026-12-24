import type { InputHTMLAttributes } from "react";

interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  label: string;
  hint?: string;
  onChange: (value: string) => void;
}

export const inputStyle = "mt-1 block w-full rounded-md border border-border bg-surface px-4 py-3 text-base font-normal text-text-primary placeholder:text-text-muted";

// A text box with its name above it
export const Field = ({ label, hint, onChange, ...input }: FieldProps) => (
  <label className="block text-sm font-medium">
    {label}
    <input {...input} onChange={(e) => onChange(e.target.value)} className={inputStyle} />
    {hint && <span className="mt-1 block font-normal text-text-muted">{hint}</span>}
  </label>
);
