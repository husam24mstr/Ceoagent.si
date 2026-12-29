import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getSupabase, isSupabaseConfigured, SUPABASE_NOT_CONFIGURED } from "@/lib/supabase-browser";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const configured = isSupabaseConfigured();

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (loading || !configured) return;
    setLoading(true);
    setError("");
    setNotice("");
    try {
      const supabase = getSupabase();
      if (mode === "signup") {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: `${window.location.origin}/app` },
        });
        if (signUpError) throw signUpError;
        if (data.session) {
          await navigate({ to: "/app", search: {} });
        } else {
          setNotice("Account created. Check your email to confirm your address, then sign in.");
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (signInError) throw signInError;
        await navigate({ to: "/app", search: {} });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-md px-6 pb-20 pt-14 sm:pt-20">
      <p className="text-xs font-semibold uppercase text-primary">
        {mode === "signup" ? "Create your account" : "Welcome back"}
      </p>
      <h1 className="mt-4 text-4xl font-semibold">
        {mode === "signup" ? "Start with 3 free memos a month." : "Sign in to CeoAgent.si"}
      </h1>
      {!configured ? (
        <p
          role="alert"
          className="mt-8 rounded-lg border border-border bg-surface p-5 text-sm leading-relaxed text-muted-foreground"
        >
          {SUPABASE_NOT_CONFIGURED}
        </p>
      ) : (
        <form onSubmit={submit} className="mt-8 flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="auth-email" className="text-xs font-medium text-muted-foreground">
              Email
            </label>
            <input
              id="auth-email"
              type="email"
              required
              autoComplete="email"
              className="engine-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="auth-password" className="text-xs font-medium text-muted-foreground">
              Password
            </label>
            <input
              id="auth-password"
              type="password"
              required
              minLength={8}
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              className="engine-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <Button type="submit" variant="premium" className="h-12" disabled={loading}>
            {loading && <LoaderCircle className="animate-spin" />}
            {mode === "signup" ? "Create free account" : "Sign in"}
          </Button>
          {error && (
            <p role="alert" className="text-sm text-gold">
              {error}
            </p>
          )}
          {notice && (
            <p role="status" className="text-sm text-muted-foreground">
              {notice}
            </p>
          )}
        </form>
      )}
      <p className="mt-6 text-sm text-muted-foreground">
        {mode === "signup" ? (
          <>
            Already have an account?{" "}
            <Link to="/login" className="text-primary hover:underline">
              Sign in
            </Link>
          </>
        ) : (
          <>
            New to CeoAgent.si?{" "}
            <Link to="/signup" className="text-primary hover:underline">
              Create a free account
            </Link>
          </>
        )}
      </p>
    </main>
  );
}
