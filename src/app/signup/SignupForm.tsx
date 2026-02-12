"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";

export function SignupForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name, username }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Registration failed");
        return;
      }
      await signIn("credentials", {
        email,
        password,
        callbackUrl: "/dashboard",
      });
      router.push("/dashboard");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-10 space-y-5">
      {error && <p className="text-sm text-destructive">{error}</p>}

      {/* Name */}
      <Input
        id="name"
        name="name"
        type="text"
        autoComplete="name"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="h-11 rounded-lg border-border bg-muted/40 px-4 text-sm placeholder:text-muted-foreground/60"
      />

      {/* Username */}
      <div>
        <Input
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          placeholder="Username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value.replace(/[^a-zA-Z0-9_]/g, ""))
          }
          required
          className="h-11 rounded-lg border-border bg-muted/40 px-4 text-sm placeholder:text-muted-foreground/60"
        />
        <p className="mt-1.5 text-xs text-muted-foreground">
          mylinks.app/{username || "username"}
        </p>
      </div>

      {/* Email + Password inline */}
      <div className="flex items-center gap-2">
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="h-11 flex-1 rounded-lg border-border bg-muted/40 px-4 text-sm placeholder:text-muted-foreground/60"
        />
        <div className="relative flex-1">
          <Input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
            className="h-11 w-full rounded-lg border-border bg-muted/40 px-4 pr-16 text-sm placeholder:text-muted-foreground/60"
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      {/* Sign up button */}
      <button
        type="submit"
        disabled={loading}
        className="flex h-12 w-full items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background shadow-sm transition-colors hover:bg-foreground/90 disabled:opacity-50"
      >
        {loading ? "Creating account..." : "Sign up"}
      </button>

      {/* OR divider */}
      <div className="flex items-center gap-4 py-1">
        <span className="text-xs font-medium text-muted-foreground">OR</span>
      </div>

      {/* Google sign-up — blue pill */}
      <button
        type="button"
        onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-sky-500 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sky-600"
      >
        <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            fill="#fff"
          />
          <path
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            fill="#fff"
          />
          <path
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            fill="#fff"
          />
          <path
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            fill="#fff"
          />
        </svg>
        Sign up with Google
      </button>
    </form>
  );
}
