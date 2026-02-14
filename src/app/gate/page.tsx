import type { Metadata } from "next";
import { GateForm } from "./GateForm";

export const metadata: Metadata = {
  title: "Access | MyLinks",
  description: "Enter the access password.",
};

type Props = {
  searchParams: Promise<{ next?: string }>;
};

export default async function GatePage({ searchParams }: Props) {
  const { next } = await searchParams;
  const nextUrl = next && next !== "/" ? decodeURIComponent(next) : "/";

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-6 rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
        <div className="text-center space-y-1">
          <h1 className="text-xl font-semibold text-foreground">
            Access required
          </h1>
          <p className="text-sm text-muted-foreground">
            Enter the password to continue.
          </p>
        </div>
        <GateForm nextUrl={nextUrl} />
      </div>
    </div>
  );
}
