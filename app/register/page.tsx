"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { SubmitEvent, useState } from "react";
import { ApiError } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useTranslations } from "next-intl";

export default function RegisterPage() {
  const t = useTranslations('Register')
  const router = useRouter();
  const { register } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await register({ email, password });
      router.replace("/");
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setError(t('errors.emailTaken'));
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError(t('errors.createAccountFail'));
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg p-4">
      <div className="w-full max-w-sm rounded-lg border border-border bg-bg-secondary p-5 shadow-xl">
        <h1 className="text-lg font-medium text-text-primary">
          {t('title')}
        </h1>
        <p className="mt-1 text-sm text-text-tertiary">
          {t('subtitle')}
        </p>

        <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="register-email"
              className="mb-1 block text-xs font-medium text-text-accent"
            >
              {t('email')}
            </label>
            <input
              id="register-email"
              type="email"
              required
              autoComplete="email"
              className="w-full rounded-md border border-border-input bg-bg-input px-3 py-2 text-sm text-text-input outline-none focus:border-border-focus"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="register-password"
              className="mb-1 block text-xs font-medium text-text-accent"
            >
              {t('password')}
            </label>
            <input
              id="register-password"
              type="password"
              required
              autoComplete="new-password"
              minLength={8}
              className="w-full rounded-md border border-border-input bg-bg-input px-3 py-2 text-sm text-text-input outline-none focus:border-border-focus"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>

          {error ? (
            <p className="text-sm text-error" role="alert">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-md bg-bg-primary px-3 py-2 text-sm font-medium text-text-on-accent hover:bg-bg-primary-hover disabled:opacity-60"
          >
            {isSubmitting ? t('creatingAccount') : t('createAccount')}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-text-tertiary">
          {t('loginPrompt')}{" "}
          <Link
            href="/"
            className="font-medium text-text-link hover:underline"
          >
            {t('signIn')}
          </Link>
        </p>
      </div>
    </div>
  );
}
