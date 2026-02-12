import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "./LoginForm";

export const metadata = {
  title: "Log in to your MyLinks",
  description: "Good to have you back!",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen bg-white dark:bg-background">
      {/* Left side — form */}
      <div className="flex flex-1 flex-col justify-center px-8 py-12 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Log in to your MyLinks
          </h1>
          <p className="mt-1 text-muted-foreground">Good to have you back!</p>

          <Suspense
            fallback={
              <div className="mt-10 h-64 animate-pulse rounded-md bg-muted" />
            }
          >
            <LoginForm />
          </Suspense>

          <p className="mt-8 text-sm text-muted-foreground">
            <Link href="/signup" className="hover:underline">
              or sign up
            </Link>
          </p>
        </div>
      </div>

      {/* Right side — floating brand cards */}
      <div className="relative hidden flex-1 overflow-hidden lg:flex lg:items-center lg:justify-center">
        {/* Twitter / X — tall blue */}
        <div className="absolute left-[15%] top-[18%] h-40 w-28 rotate-[-8deg] rounded-2xl bg-sky-400 shadow-xl">
          <div className="flex h-full items-center justify-center">
            <svg className="size-10 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
            </svg>
          </div>
        </div>

        {/* YouTube — red square */}
        <div className="absolute left-[38%] top-[14%] size-24 rotate-[6deg] rounded-2xl bg-red-500 shadow-xl">
          <div className="flex h-full items-center justify-center">
            <svg className="size-8 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </div>
        </div>

        {/* Dribbble — pink */}
        <div className="absolute right-[12%] top-[15%] size-28 rotate-[-4deg] rounded-2xl bg-pink-300 shadow-xl">
          <div className="flex h-full items-center justify-center">
            <svg className="size-10 text-pink-800" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.81zm-11.62-2.58c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-9.025c.46.008 4.683.018 9.34-1.274-1.672-2.97-3.48-5.467-3.748-5.833-3.03 1.398-5.303 4.2-5.592 7.107zm7.56-7.87c.282.38 2.11 2.87 3.762 5.91 3.584-1.344 5.104-3.383 5.284-3.642A9.934 9.934 0 0012.003 1.71a9.89 9.89 0 00-2.48.316zm10.612 3.748c-.214.288-1.89 2.44-5.622 3.96.257.526.504 1.063.737 1.604.083.196.165.392.243.588 3.5-.44 6.97.266 7.314.338a9.937 9.937 0 00-2.672-6.49z" />
            </svg>
          </div>
        </div>

        {/* Dribbble secondary — small pink circle-ish */}
        <div className="absolute left-[32%] top-[38%] size-10 rotate-[12deg] rounded-xl bg-pink-200 shadow-lg" />

        {/* Large orange card */}
        <div className="absolute bottom-[14%] left-[20%] h-44 w-40 rotate-[3deg] rounded-2xl bg-orange-500 shadow-2xl">
          <div className="flex h-full items-center justify-center">
            <svg className="size-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="14" y2="12" />
              <line x1="4" y1="18" x2="18" y2="18" />
            </svg>
          </div>
        </div>

        {/* Ko-fi — small yellow */}
        <div className="absolute bottom-[18%] right-[22%] size-20 rotate-[-6deg] rounded-2xl bg-yellow-400 shadow-xl">
          <div className="flex h-full items-center justify-center text-3xl">
            ☕
          </div>
        </div>
      </div>
    </div>
  );
}
