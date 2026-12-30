import type { FieldErrors, FieldValues, Resolver } from "react-hook-form";

type Check = (value: string) => string | false;

/** Checks for the public forms. A full validation library was heavier than the rest of the page; the server checks everything again. */
export type Checks<T extends FieldValues> = Partial<Record<keyof T, Check>>;

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
export const isPhone = (v: string) => /^\+?\d{7,15}$/.test(v.replace(/[\s\-()]/g, ""));

/** Each check returns the message to show, or false when the value is fine. */
export function checkResolver<T extends FieldValues>(checks: Checks<T>): Resolver<T> {
  return (values) => {
    const errors: Record<string, { type: string; message: string }> = {};
    for (const [name, check] of Object.entries(checks) as [string, Check][]) {
      const message = check(String(values[name] ?? "").trim());
      if (message) errors[name] = { type: "check", message };
    }
    if (Object.keys(errors).length) return { values: {}, errors: errors as FieldErrors<T> };
    return { values, errors: {} };
  };
}
