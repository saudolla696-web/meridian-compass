import { FormEvent, useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AdminPanel } from "../../components/site/AdminPanel";
import { supabase } from "../../lib/supabase";

export const Route = createFileRoute("/admin/reset-password")({
  head: () => ({
    meta: [
      { title: "Reset Password | Meridian Digital" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [hasRecoverySession, setHasRecoverySession] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!supabase) return;

    let active = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (active && data.session) setHasRecoverySession(true);
    });

    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" && session) setHasRecoverySession(true);
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  async function requestReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) {
      setStatus("error");
      setMessage("Password reset is not configured yet.");
      return;
    }

    setStatus("loading");
    setMessage("");
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/admin/reset-password`,
    });

    if (error) {
      setStatus("error");
      if (error.status === 429 || /rate limit|too many requests/i.test(error.message)) {
        setMessage(
          "A reset email was requested recently. Wait one minute, then use the newest reset email only.",
        );
      } else {
        setMessage(
          "We could not send the reset email. Please check your connection and try again.",
        );
      }
      return;
    }

    setStatus("sent");
    setMessage("If that address is an administrator account, a reset link is on its way.");
  }

  async function updatePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    if (password.length < 10) {
      setStatus("error");
      setMessage("Choose a password with at least 10 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setStatus("error");
      setMessage("The passwords do not match.");
      return;
    }

    setStatus("loading");
    setMessage("");
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setStatus("error");
      setMessage("Your reset link may have expired. Request a new one and try again.");
      return;
    }

    await supabase.auth.signOut();
    await navigate({ to: "/admin/login" });
  }

  return (
    <AdminPanel title="Reset password">
      <p className="mt-4 text-sm leading-6 text-slate-muted">
        {hasRecoverySession
          ? "Choose a password with at least 10 characters."
          : "Enter your admin email to receive a reset link."}
      </p>

      {hasRecoverySession ? (
        <form className="mt-8 space-y-5" onSubmit={updatePassword}>
          <label className="block text-sm text-ivory/85">
            New password
            <input
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          <label className="block text-sm text-ivory/85">
            Confirm new password
            <input
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
            />
          </label>
          {status === "error" && (
            <p role="alert" className="text-sm text-red-300">
              {message}
            </p>
          )}
          <button
            className="btn-gold w-full justify-center"
            type="submit"
            disabled={status === "loading"}
          >
            {status === "loading" ? "Saving…" : "Save new password"}
          </button>
        </form>
      ) : (
        <form className="mt-8 space-y-5" onSubmit={requestReset}>
          <label className="block text-sm text-ivory/85">
            Email address
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          {status === "error" && (
            <p role="alert" className="text-sm text-red-300">
              {message}
            </p>
          )}
          {status === "sent" && (
            <p role="status" className="text-sm text-emerald-200">
              {message}
            </p>
          )}
          <button
            className="btn-gold w-full justify-center"
            type="submit"
            disabled={status === "loading"}
          >
            {status === "loading" ? "Sending…" : "Send reset link"}
          </button>
        </form>
      )}

      <Link to="/admin/login" className="studio-link mt-4">
        Back to sign in
      </Link>
    </AdminPanel>
  );
}
