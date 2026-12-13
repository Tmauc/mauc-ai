import { useState, type SyntheticEvent } from "react";

export function AdminLoginForm() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const handleSubmit = async (ev: SyntheticEvent): Promise<void> => {
    ev.preventDefault();
    if (!password || pending) return;
    setPending(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        window.location.href = "/admin";
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { readonly error?: string };
      setError(data.error ?? "Authentication failed.");
    } catch {
      setError("Network error while signing in.");
    } finally {
      setPending(false);
    }
  };

  return (
    <form
      onSubmit={(ev) => {
        void handleSubmit(ev);
      }}
      className="mx-auto w-full max-w-sm space-y-4 rounded-2xl border border-[var(--lab-line)] bg-[var(--lab-surface)] p-6 shadow-sm"
    >
      <div>
        <p className="font-mono text-xs tracking-wider text-[var(--lab-muted)] uppercase">
          mauc.ai · admin
        </p>
        <h1 className="mt-1 text-xl font-semibold text-[var(--lab-ink)]">Studio Sign In</h1>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="admin-password" className="block font-mono text-xs text-[var(--lab-muted)]">
          Passphrase
        </label>
        <input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(ev) => {
            setPassword(ev.target.value);
          }}
          className="min-h-11 w-full rounded-lg border border-[var(--lab-line-strong)] bg-[var(--lab-surface)] px-3 text-sm text-[var(--lab-ink)]"
        />
      </div>

      {error ? (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="min-h-11 w-full rounded-lg bg-[var(--lab-ink)] px-4 font-mono text-xs font-medium text-[var(--lab-surface)] disabled:opacity-50"
      >
        {pending ? "Verifying..." : "Sign In"}
      </button>
    </form>
  );
}
