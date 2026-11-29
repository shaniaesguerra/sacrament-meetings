import type { Metadata } from "next";
import { signIn } from "@/auth";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to manage sacrament meeting plans.",
};

type LoginPageProps = {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
};

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <Suspense fallback={<main className="mx-auto max-w-md px-6 py-10">Loading sign-in…</main>}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}

async function LoginContent({ searchParams }: LoginPageProps) {
  const { callbackUrl, error } = await searchParams;

  async function login(formData: FormData) {
    "use server";

    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: callbackUrl || "/meetings/new",
    });
  }

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md items-center px-6 py-10">
      <form action={login} className="w-full rounded-2xl border border-border bg-surface p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-foreground">Sign in</h1>
        <p className="mt-2 text-text-secondary">
          Use the demo account to manage meetings.
        </p>

        {error && (
          <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
            The email or password was incorrect.
          </p>
        )}

        <label className="mt-6 block text-sm font-medium text-foreground" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          defaultValue="demo@example.com"
          required
          className="mt-2 w-full rounded-lg border border-border px-4 py-3"
        />

        <label className="mt-4 block text-sm font-medium text-foreground" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          defaultValue="password123"
          required
          className="mt-2 w-full rounded-lg border border-border px-4 py-3"
        />

        <button
          type="submit"
          className="mt-6 w-full rounded-lg bg-primary px-4 py-3 font-semibold text-white hover:bg-primary-hover"
        >
          Sign in
        </button>

        <p className="mt-4 text-xs text-text-secondary">
          Demo credentials: demo@example.com / password123
        </p>
      </form>
    </main>
  );
}
