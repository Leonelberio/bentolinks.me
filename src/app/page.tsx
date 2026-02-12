import Link from "next/link";
import type { Metadata } from "next";
import { auth } from "@/auth";

export async function generateMetadata(): Promise<Metadata> {
  const session = await auth();
  if (session?.user?.name) {
    return {
      title: `${session.user.name} | MyLinks`,
      description: "Your link-in-bio, beautifully organized.",
    };
  }
  if (session?.user) {
    const username = (session.user as { username?: string }).username;
    return {
      title: username ? `${username} | MyLinks` : "MyLinks",
      description: "Your link-in-bio, beautifully organized.",
    };
  }
  return {
    title: "MyLinks",
    description: "Your link-in-bio, beautifully organized.",
  };
}

export default async function Home() {
  const session = await auth();
  const isAuthenticated = !!session?.user;

  return (
    <div className="min-h-screen bg-background overflow-hidden relative">
      {/* Floating cards layer - behind hero text, pushed to edges */}
      <div className="pointer-events-none fixed inset-0 hidden lg:block">
        {/* Support my art - top left */}
        <div className="absolute left-[4%] top-[10%] w-48 rotate-[-6deg]">
          <FloatingCard
            className="bg-amber-50 dark:bg-amber-950/30"
            icon="☕"
            iconBg="bg-amber-500/20 text-amber-700"
            title="Support my art"
            cta="Support"
            ctaClass="bg-emerald-500 text-white"
          />
        </div>

        {/* The Verge + Gadget Reviews cluster - bottom left */}
        <div className="absolute left-[3%] bottom-[12%] w-52 rotate-[2deg]">
          <FloatingCard
            className="bg-card shadow-xl"
            icon="V"
            iconBg="bg-violet-500 text-white font-bold"
            title="The Verge is partnering with the Computer History Museum"
            sub="theverge.com"
          />
          <div className="absolute -bottom-6 -right-8 w-40 rotate-[-4deg]">
            <FloatingCard
              className="bg-red-50 shadow-xl dark:bg-red-950/30"
              icon="▶"
              iconBg="bg-red-500 text-white"
              title="Gadget Reviews"
              cta="Subscribe 304k"
              ctaClass="bg-red-500 text-white"
            />
          </div>
        </div>

        {/* How to Paint - right side, mid-low */}
        <div className="absolute right-[4%] bottom-[18%] w-52 rotate-[4deg]">
          <FloatingCard
            className="bg-orange-50 shadow-xl dark:bg-orange-950/30"
            icon="◇"
            iconBg="bg-orange-500 text-white"
            title="How to Paint Like Hayao Miyazaki"
            sub="November 1, 2021"
            hasImage
          />
        </div>

        {/* My Tweets - top right */}
        <div className="absolute right-[5%] top-[8%] w-48 rotate-[-3deg]">
          <FloatingCard
            className="bg-sky-50 shadow-xl dark:bg-sky-950/30"
            icon="𝕏"
            iconBg="bg-sky-500 text-white"
            title="My Tweets"
            sub="@chloez"
            cta="Follow 12k"
            ctaClass="bg-sky-400 text-white"
          />
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Centered hero */}
        <div className="flex flex-1 flex-col items-center justify-center px-4 py-24">
          {/* Logo */}
          <div className="mb-8 grid size-12 grid-cols-2 gap-1 rounded-lg">
            <div className="size-5 rounded-sm bg-blue-500" />
            <div className="size-5 rounded-sm bg-emerald-500" />
            <div className="size-5 rounded-sm bg-amber-500" />
            <div className="size-5 rounded-sm bg-rose-500" />
          </div>

          <h1 className="max-w-2xl text-center text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            {isAuthenticated ? (
              <>
                Welcome back,{" "}
                <span className="inline-block rounded-lg bg-emerald-500 px-3 py-0.5 text-white">
                  {session?.user?.name ?? (session?.user as { username?: string })?.username ?? "you"}
                </span>
              </>
            ) : (
              <>
                Your link-in-bio,{" "}
                <span className="inline-block rounded-lg bg-emerald-500 px-3 py-0.5 text-white">
                  beautifully organized
                </span>
              </>
            )}
          </h1>

          <p className="mt-5 max-w-sm text-center text-base text-muted-foreground">
            {isAuthenticated
              ? "Manage your links or view your profile."
              : "One page. All your links. Drag, drop, and share."}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {isAuthenticated ? (
              <>
                <Link
                  href="/dashboard"
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-foreground px-6 text-sm font-medium text-background shadow-sm hover:bg-foreground/90"
                >
                  Dashboard
                </Link>
                {(session?.user as { username?: string })?.username && (
                  <Link
                    href={`/${(session.user as { username?: string }).username}`}
                    className="inline-flex h-11 items-center justify-center rounded-lg border border-border px-6 text-sm font-medium hover:bg-muted"
                  >
                    My profile
                  </Link>
                )}
                <Link
                  href="/explore"
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-border px-6 text-sm font-medium hover:bg-muted"
                >
                  Explore
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/signup"
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-foreground px-6 text-sm font-medium text-background shadow-sm hover:bg-foreground/90"
                >
                  Get started free
                </Link>
                <Link
                  href="/login"
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-border px-6 text-sm font-medium hover:bg-muted"
                >
                  Log in
                </Link>
                <Link
                  href="/explore"
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-border px-6 text-sm font-medium hover:bg-muted"
                >
                  Explore
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Bottom link - only when not authenticated */}
        {!isAuthenticated && (
          <div className="pb-6 text-center text-sm text-muted-foreground">
            <Link href="/login" className="hover:underline">Log in</Link>
          </div>
        )}
      </div>

      {/* Mobile cards (scrollable row below hero) */}
      <div className="flex gap-4 overflow-x-auto px-4 pb-8 lg:hidden">
        <div className="w-44 shrink-0">
          <FloatingCard
            className="bg-amber-50 dark:bg-amber-950/30"
            icon="☕"
            iconBg="bg-amber-500/20 text-amber-700"
            title="Support my art"
            cta="Support"
            ctaClass="bg-emerald-500 text-white"
          />
        </div>
        <div className="w-44 shrink-0">
          <FloatingCard
            className="bg-sky-50 dark:bg-sky-950/30"
            icon="𝕏"
            iconBg="bg-sky-500 text-white"
            title="My Tweets"
            sub="@chloez"
            cta="Follow 12k"
            ctaClass="bg-sky-400 text-white"
          />
        </div>
        <div className="w-44 shrink-0">
          <FloatingCard
            className="bg-red-50 dark:bg-red-950/30"
            icon="▶"
            iconBg="bg-red-500 text-white"
            title="Gadget Reviews"
            cta="Subscribe 304k"
            ctaClass="bg-red-500 text-white"
          />
        </div>
        <div className="w-52 shrink-0">
          <FloatingCard
            className="bg-orange-50 dark:bg-orange-950/30"
            icon="◇"
            iconBg="bg-orange-500 text-white"
            title="How to Paint Like Hayao Miyazaki"
            sub="November 1, 2021"
          />
        </div>
      </div>
    </div>
  );
}

function FloatingCard({
  className,
  icon,
  iconBg = "bg-muted",
  title,
  sub,
  cta,
  ctaClass,
  hasImage,
}: {
  className?: string;
  icon: string;
  iconBg?: string;
  title: string;
  sub?: string;
  cta?: string;
  ctaClass?: string;
  hasImage?: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-2.5 rounded-2xl border border-border/40 p-4 shadow-lg backdrop-blur-sm ${className ?? ""}`}
    >
      <div
        className={`inline-flex size-10 items-center justify-center rounded-xl text-lg ${iconBg}`}
      >
        {icon}
      </div>
      <h3 className="text-sm font-semibold leading-tight text-foreground">{title}</h3>
      {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
      {hasImage && (
        <div className="mt-1 h-20 w-full overflow-hidden rounded-lg bg-gradient-to-br from-green-200 to-amber-100 dark:from-green-900/30 dark:to-amber-900/30" />
      )}
      {cta && (
        <span
          className={`mt-auto w-fit rounded-full px-3 py-1 text-xs font-medium ${ctaClass ?? ""}`}
        >
          {cta}
        </span>
      )}
    </div>
  );
}
