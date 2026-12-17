"use client";

import Link from "next/link";
import { SubmitEvent, useState } from "react";
import { ApiError } from "@/app/api/client";
import { useAuth } from "@/app/context/AuthContext";
import { useTranslations } from "next-intl";

export function LoginModal() {
  const { login } = useAuth();
  const t = useTranslations('Login')
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await login({ email, password });
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setError(t('errors.invalidCredentials'));
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError(t('errors.signInFail'));
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-overlay-strong p-4"
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-title"
        className="w-full max-w-sm rounded-lg border border-border bg-bg-secondary p-5 shadow-xl"
      >
        <h1
          id="login-title"
          className="text-lg font-medium text-text-primary"
        >
          {t('title')}
        </h1>
        <p className="mt-1 text-sm text-text-tertiary">
          {t('subtitle')}
        </p>

        <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="login-email"
              className="mb-1 block text-xs font-medium text-text-accent"
            >
              {t('email')}
            </label>
            <input
              id="login-email"
              autoFocus
              required
              autoComplete="email"
              className="w-full rounded-md border border-border-input bg-bg-input px-3 py-2 text-sm text-text-input outline-none focus:border-border-focus"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="mb-1 block text-xs font-medium text-text-accent"
            >
              {t('password')}
            </label>
            <input
              id="login-password"
              type="password"
              required
              autoComplete="current-password"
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
            {isSubmitting ? t('signingIn') : t('signIn')}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-text-tertiary">
          {t('registerPrompt')}{" "}
          <Link
            href="/register"
            className="font-medium text-text-link hover:underline"
          >
            {t('register')}
          </Link>
        </p>
      </div>
    </div>
  );
}
