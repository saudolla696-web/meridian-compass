import { FormEvent, useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AdminPanel } from "../../components/site/AdminPanel";
import { supabase } from "../../lib/supabase";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [
      { title: "Admin Sign In | Meridian Digital" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!supabase) return;

    let active = true;
    void supabase.auth.getUser().then(({ data }) => {
      if (active && data.user?.app_metadata?.role === "admin") {
        void navigate({ to: "/admin" });
      }
    });

    return () => {
      active = false;
    };
  }, [navigate]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!supabase) {
      setStatus("error");
      setMessage("Admin sign-in is not configured yet.");
      return;
    }

    setStatus("loading");
    setMessage("");

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error || !data.user) {
      setStatus("error");
      setMessage("Your email or password is not recognised.");
      return;
    }

    if (data.user.app_metadata?.role !== "admin") {
      await supabase.auth.signOut();
      setStatus("error");
      setMessage("This account does not have administrator access.");
      return;
    }

    await navigate({ to: "/admin" });
  }

  return (
    <AdminPanel title="Admin sign in">
      <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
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
        <label className="block text-sm text-ivory/85">
          Password
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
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
          {status === "loading" ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <Link to="/admin/reset-password" className="studio-link mt-4">
        Forgot your password?
      </Link>
    </AdminPanel>
  );
}
