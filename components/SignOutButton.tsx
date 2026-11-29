import { signOut } from "@/auth";

export default function SignOutButton() {
  async function logout() {
    "use server";
    await signOut({ redirectTo: "/" });
  }

  return (
    <form action={logout}>
      <button
        type="submit"
        className="rounded-lg border border-border px-3 py-2 text-sm font-medium text-text-secondary hover:border-primary hover:text-primary"
      >
        Sign out
      </button>
    </form>
  );
}
