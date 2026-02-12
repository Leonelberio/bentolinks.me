import Link from "next/link";

export const metadata = {
  title: "Reset Password",
  description: "Reset your MyLinks password",
};

export default function ResetPasswordPage() {
  return (
    <div className="flex min-h-screen bg-white dark:bg-background">
      {/* Left side — form */}
      <div className="flex flex-1 flex-col justify-center px-8 py-12 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Reset your password
          </h1>
          <p className="mt-1 text-muted-foreground">
            Enter your email and we&apos;ll send you a link to reset your
            password.
          </p>

          <ResetForm />

          <p className="mt-8 text-sm text-muted-foreground">
            <Link href="/login" className="hover:underline">
              Back to log in
            </Link>
          </p>
        </div>
      </div>

      {/* Right side — floating brand cards */}
      <div className="relative hidden flex-1 overflow-hidden lg:flex lg:items-center lg:justify-center">
        {/* Teal card */}
        <div className="absolute left-[15%] top-[20%] h-36 w-32 rotate-[-5deg] rounded-2xl bg-teal-400 shadow-xl">
          <div className="flex h-full items-center justify-center">
            <svg
              className="size-10 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </div>
        </div>

        {/* Indigo card */}
        <div className="absolute right-[12%] top-[15%] size-28 rotate-[6deg] rounded-2xl bg-indigo-500 shadow-xl">
          <div className="flex h-full items-center justify-center">
            <svg
              className="size-10 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
            </svg>
          </div>
        </div>

        {/* Large amber card */}
        <div className="absolute bottom-[15%] left-[18%] h-40 w-36 rotate-[3deg] rounded-2xl bg-amber-400 shadow-xl">
          <div className="flex h-full items-center justify-center">
            <svg
              className="size-12 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
        </div>

        {/* Pink accent */}
        <div className="absolute bottom-[22%] right-[20%] size-24 rotate-[-7deg] rounded-2xl bg-pink-400 shadow-xl">
          <div className="flex h-full items-center justify-center">
            <svg
              className="size-8 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </div>
        </div>

        {/* Small green accent */}
        <div className="absolute left-[40%] top-[45%] size-10 rotate-[14deg] rounded-xl bg-emerald-300 shadow-lg" />
      </div>
    </div>
  );
}

function ResetForm() {
  return (
    <form className="mt-10 space-y-5">
      {/* Email input */}
      <input
        id="reset-email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="Email address"
        required
        className="flex h-11 w-full rounded-lg border border-border bg-muted/40 px-4 text-sm placeholder:text-muted-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />

      {/* Submit button */}
      <button
        type="submit"
        className="flex h-12 w-full items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background shadow-sm transition-colors hover:bg-foreground/90"
      >
        Send reset link
      </button>

      <p className="text-center text-xs text-muted-foreground">
        Password reset is not configured yet.
        <br />
        You can also{" "}
        <a href="/login" className="text-sky-500 hover:underline">
          sign in with Google
        </a>{" "}
        instead.
      </p>
    </form>
  );
}
