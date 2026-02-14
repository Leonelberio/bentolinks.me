"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Props = {
  nextUrl: string;
};

export function GateForm({ nextUrl }: Props) {
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");

  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!password.trim()) return;

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: password.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Invalid password.");
        return;
      }

      router.push(nextUrl);
      router.refresh();
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        disabled={status === "loading"}
        className="h-11"
        autoFocus
        autoComplete="current-password"
      />
      <Button
        type="submit"
        disabled={status === "loading"}
        className="h-11 w-full bg-emerald-500 text-white hover:bg-emerald-600"
      >
        {status === "loading" ? "Checking…" : "Continue"}
      </Button>
      {status === "error" && message && (
        <p className="text-center text-sm text-destructive">
          {message}
        </p>
      )}
    </form>
  );
}
