import { useId, type ReactNode } from "react";

import { site } from "@/content/site";

export function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  autoComplete,
  multiline,
  inputMode,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  multiline?: boolean;
  inputMode?: "decimal";
}) {
  const id = useId();
  const shared = {
    id,
    value,
    placeholder,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
  };
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {multiline ? (
        <textarea {...shared} onChange={(e) => onChange(e.target.value)} rows={4} />
      ) : (
        <input
          {...shared}
          autoComplete={autoComplete}
          inputMode={inputMode}
          onChange={(e) => onChange(e.target.value)}
          type={type}
        />
      )}
      {error && (
        <p className="field__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

export function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} onChange={(e) => onChange(e.target.value)} value={value}>
        <option value="">Choose one</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}

/** Tappable options. `multiple` makes them checkboxes, otherwise radios. */
export function Options({
  legend,
  options,
  value,
  onChange,
  multiple,
  children,
}: {
  legend: string;
  options: string[];
  value: string[];
  onChange: (value: string[]) => void;
  multiple?: boolean;
  children?: ReactNode;
}) {
  const name = useId();
  return (
    <fieldset className="options">
      <legend>{legend}</legend>
      <div className="options__grid">
        {options.map((option) => (
          <label className="opt" key={option}>
            <input
              checked={value.includes(option)}
              name={name}
              onChange={(e) => {
                if (!multiple) onChange([option]);
                else
                  onChange(
                    e.target.checked ? [...value, option] : value.filter((v) => v !== option)
                  );
              }}
              type={multiple ? "checkbox" : "radio"}
            />
            {option}
          </label>
        ))}
      </div>
      {children}
    </fieldset>
  );
}

export function Trap({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="trap">
      <label>
        Leave this empty
        <input
          autoComplete="off"
          onChange={(e) => onChange(e.target.value)}
          tabIndex={-1}
          value={value}
        />
      </label>
    </div>
  );
}

export function SendError() {
  return (
    <p className="form-error" role="alert">
      That didn’t go through. Please call or text us at <a href={site.phoneHref}>{site.phone}</a>{" "}
      and we’ll take it from there.
    </p>
  );
}

export const isEmail = (value: string) => /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(value.trim());
