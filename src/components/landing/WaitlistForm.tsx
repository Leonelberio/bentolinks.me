"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong.");
        return;
      }

      setStatus("success");
      setEmail("");
      setMessage("You're on the list! We'll be in touch.");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-3">
        <p className="text-center text-sm font-medium text-emerald-600 dark:text-emerald-400">
          {message}
        </p>
        <button
          type="button"
          onClick={() => { setStatus("idle"); setMessage(""); }}
          className="text-sm text-muted-foreground hover:text-foreground underline"
        >
          Add another email
        </button>
      </div>
    );
  }

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-2">
      <form onSubmit={handleSubmit} className="flex w-full flex-col gap-2 sm:flex-row sm:gap-2">
        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === "loading"}
          className="h-11 flex-1 bg-background"
          required
        />
        <Button
          type="submit"
          disabled={status === "loading"}
          className="h-11 shrink-0 bg-emerald-500 px-6 text-sm font-medium text-white hover:bg-emerald-600"
        >
          {status === "loading" ? "Joining…" : "Join waitlist"}
        </Button>
      </form>
      {status === "error" && message && (
        <p className="w-full text-center text-sm text-destructive">
          {message}
        </p>
      )}
    </div>
  );
}
