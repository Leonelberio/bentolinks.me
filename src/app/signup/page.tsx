import Link from "next/link";
import { SignupForm } from "./SignupForm";

export const metadata = {
  title: "Sign up for MyLinks",
  description: "Create your MyLinks profile",
};

export default function SignupPage() {
  return (
    <div className="flex min-h-screen bg-white dark:bg-background">
      {/* Left side — form */}
      <div className="flex flex-1 flex-col justify-center px-8 py-12 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Sign up for MyLinks
          </h1>
          <p className="mt-1 text-muted-foreground">
            Create your link-in-bio profile.
          </p>

          <SignupForm />

          <p className="mt-8 text-sm text-muted-foreground">
            <Link href="/login" className="hover:underline">
              or log in
            </Link>
          </p>
        </div>
      </div>

      {/* Right side — floating brand cards */}
      <div className="relative hidden flex-1 overflow-hidden lg:flex lg:items-center lg:justify-center">
        {/* Green large card */}
        <div className="absolute left-[12%] top-[12%] h-44 w-36 rotate-[-6deg] rounded-2xl bg-emerald-500 shadow-xl">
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
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
          </div>
        </div>

        {/* Purple card */}
        <div className="absolute right-[10%] top-[18%] size-28 rotate-[5deg] rounded-2xl bg-violet-500 shadow-xl">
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
              <rect width="18" height="18" x="3" y="3" rx="2" />
              <path d="M3 9h18" />
              <path d="M9 21V9" />
            </svg>
          </div>
        </div>

        {/* Orange card */}
        <div className="absolute left-[30%] top-[42%] size-24 rotate-[8deg] rounded-2xl bg-orange-400 shadow-xl">
          <div className="flex h-full items-center justify-center text-3xl">
            🎨
          </div>
        </div>

        {/* Blue tall card */}
        <div className="absolute bottom-[15%] left-[14%] h-36 w-28 rotate-[4deg] rounded-2xl bg-sky-400 shadow-xl">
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
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
        </div>

        {/* Rose card */}
        <div className="absolute bottom-[12%] right-[16%] size-32 rotate-[-4deg] rounded-2xl bg-rose-400 shadow-xl">
          <div className="flex h-full items-center justify-center">
            <svg
              className="size-12 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </div>
        </div>

        {/* Small yellow accent */}
        <div className="absolute right-[30%] top-[50%] size-12 rotate-[12deg] rounded-xl bg-amber-300 shadow-lg" />
      </div>
    </div>
  );
}
