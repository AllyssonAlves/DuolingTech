"use client";

import { useActionState } from "react";

import type { FormState } from "@/actions/session";
import { Button } from "@/components/ui/button";

type Field = {
  name: string;
  label: string;
  type: "email" | "password";
  autoComplete: string;
  hint?: string;
};

type Props = {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  fields: Field[];
  submitLabel: string;
  pendingLabel: string;
};

export const AccountForm = ({
  action,
  fields,
  submitLabel,
  pendingLabel,
}: Props) => {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form
      action={formAction}
      // Keeps what was typed when there is an error
      onReset={(event) => event.preventDefault()}
      className="flex flex-col gap-y-5"
    >
      {fields.map((field) => (
        <div key={field.name}>
          <label
            htmlFor={field.name}
            className="mb-2 block font-bold text-neutral-700"
          >
            {field.label}
          </label>
          <input
            id={field.name}
            name={field.name}
            type={field.type}
            autoComplete={field.autoComplete}
            aria-describedby={field.hint ? `${field.name}-hint` : undefined}
            required
            className="h-12 w-full rounded-xl border-2 border-slate-300 px-4 text-base outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
          />
          {field.hint && (
            <p
              id={`${field.name}-hint`}
              className="mt-1.5 text-sm text-muted-foreground"
            >
              {field.hint}
            </p>
          )}
        </div>
      ))}
      <p role="alert" className="font-semibold text-rose-600 empty:hidden">
        {state.error}
      </p>
      <Button type="submit" size="lg" variant="secondary" disabled={pending}>
        {pending ? pendingLabel : submitLabel}
      </Button>
    </form>
  );
};
