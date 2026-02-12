"use client";

import { useState, useEffect } from "react";
import type { CardRecord } from "@/types/card";
import { Input } from "@/components/ui/input";
import { Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

/* ── hostname → platform ── */
const HOSTNAME_TO_PLATFORM: Record<string, string> = {
  "twitter.com": "twitter",
  "x.com": "x",
  "instagram.com": "instagram",
  "linkedin.com": "linkedin",
  "github.com": "github",
  "youtube.com": "youtube",
  "facebook.com": "facebook",
  "whatsapp.com": "whatsapp",
  "chat.whatsapp.com": "whatsapp",
  "wa.me": "whatsapp",
  "t.me": "telegram",
  "telegram.me": "telegram",
};

function platformFromUrl(url: string): string | null {
  try {
    const host = new URL(url).hostname.toLowerCase().replace(/^www\./, "");
    return HOSTNAME_TO_PLATFORM[host] ?? null;
  } catch {
    return null;
  }
}

function getFaviconUrl(url: string): string | null {
  try {
    const host = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64`;
  } catch {
    return null;
  }
}

/* ── platform configs ── */
type PlatformCfg = {
  bgColor: string;       // icon background
  iconColor: string;     // icon text color
  tint: string;          // card background tint
  ctaBg: string;         // CTA button bg
  ctaText: string;       // CTA button text
  label: string;         // CTA label
  icon: React.ReactNode;
};

const PLATFORM_CONFIG: Record<string, PlatformCfg> = {
  twitter: {
    bgColor: "bg-sky-500",
    iconColor: "text-white",
    tint: "bg-sky-50 dark:bg-sky-950/20",
    ctaBg: "bg-sky-500",
    ctaText: "text-white",
    label: "Follow",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
      </svg>
    ),
  },
  x: {
    bgColor: "bg-neutral-900 dark:bg-neutral-100",
    iconColor: "text-white dark:text-neutral-900",
    tint: "",
    ctaBg: "bg-neutral-900 dark:bg-neutral-100",
    ctaText: "text-white dark:text-neutral-900",
    label: "Follow",
    icon: <span className="text-lg font-bold">𝕏</span>,
  },
  instagram: {
    bgColor: "bg-gradient-to-br from-amber-400 via-rose-500 to-purple-600",
    iconColor: "text-white",
    tint: "bg-gradient-to-br from-amber-50/60 via-rose-50/60 to-purple-50/60 dark:from-amber-950/10 dark:via-rose-950/10 dark:to-purple-950/10",
    ctaBg: "bg-rose-500",
    ctaText: "text-white",
    label: "Follow",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  linkedin: {
    bgColor: "bg-blue-600",
    iconColor: "text-white",
    tint: "bg-blue-50 dark:bg-blue-950/20",
    ctaBg: "bg-blue-600",
    ctaText: "text-white",
    label: "Connect",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  github: {
    bgColor: "bg-neutral-800 dark:bg-neutral-200",
    iconColor: "text-white dark:text-neutral-900",
    tint: "",
    ctaBg: "bg-neutral-800 dark:bg-neutral-200",
    ctaText: "text-white dark:text-neutral-900",
    label: "Follow",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
  youtube: {
    bgColor: "bg-red-500",
    iconColor: "text-white",
    tint: "bg-red-50 dark:bg-red-950/20",
    ctaBg: "bg-red-500",
    ctaText: "text-white",
    label: "Subscribe",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  facebook: {
    bgColor: "bg-blue-600",
    iconColor: "text-white",
    tint: "bg-blue-50 dark:bg-blue-950/20",
    ctaBg: "bg-blue-600",
    ctaText: "text-white",
    label: "Follow",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  whatsapp: {
    bgColor: "bg-emerald-500",
    iconColor: "text-white",
    tint: "bg-emerald-50 dark:bg-emerald-950/20",
    ctaBg: "bg-emerald-500",
    ctaText: "text-white",
    label: "Chat",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  telegram: {
    bgColor: "bg-sky-500",
    iconColor: "text-white",
    tint: "bg-sky-50 dark:bg-sky-950/20",
    ctaBg: "bg-sky-500",
    ctaText: "text-white",
    label: "Join",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
};

const DEFAULT_CONFIG: PlatformCfg = {
  bgColor: "bg-neutral-400",
  iconColor: "text-white",
  tint: "",
  ctaBg: "bg-neutral-500",
  ctaText: "text-white",
  label: "Visit",
  icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
    </svg>
  ),
};

function getConfig(platform: string | null): PlatformCfg {
  const key = (platform || "").toLowerCase();
  return PLATFORM_CONFIG[key] ?? DEFAULT_CONFIG;
}

/* ── CTA URL helpers ── */
function extractUsername(url: string): string | null {
  try {
    const pathname = new URL(url).pathname;
    const parts = pathname.split("/").filter(Boolean);
    return parts[0] ?? null;
  } catch {
    return null;
  }
}

function getCtaUrl(platform: string | null, url: string): string {
  if (!url) return url;
  const p = (platform || "").toLowerCase();

  // X / Twitter → follow intent
  if (p === "x" || p === "twitter") {
    const username = extractUsername(url);
    if (username) return `https://x.com/intent/user?screen_name=${username}`;
  }

  // YouTube → subscribe confirmation
  if (p === "youtube") {
    try {
      const u = new URL(url);
      if (!u.searchParams.has("sub_confirmation")) {
        u.searchParams.set("sub_confirmation", "1");
        return u.toString();
      }
    } catch { /* fallthrough */ }
  }

  return url;
}

/* ── component ── */
type Props = {
  card: CardRecord;
  isEditing?: boolean;
  compact?: boolean;
  onDelete?: () => void;
  onUpdate?: (data: Partial<CardRecord>) => void;
};

export function CardSocialLink({ card, isEditing, compact, onDelete, onUpdate }: Props) {
  const [title, setTitle] = useState(card.title ?? "");
  const [url, setUrl] = useState(card.url ?? "");
  const [faviconError, setFaviconError] = useState(false);

  const displayUrl = (isEditing ? url.trim() : card.url) || "";
  const faviconUrl = displayUrl ? getFaviconUrl(displayUrl) : null;
  const showFavicon = faviconUrl && !faviconError;

  useEffect(() => {
    setTitle(card.title ?? "");
    setUrl(card.url ?? "");
  }, [card.id, card.title, card.url]);

  useEffect(() => {
    setFaviconError(false);
  }, [displayUrl]);

  const config = getConfig(card.platform);
  const displayTitle = card.title || card.platform || "Link";

  let hostname = "";
  if (card.url) {
    try {
      hostname = new URL(card.url).hostname.replace(/^www\./, "");
    } catch {
      hostname = card.url;
    }
  }

  const ctaUrl = card.url ? getCtaUrl(card.platform, card.url) : "";

  function handleUrlBlur() {
    const trimmed = url.trim();
    if (trimmed && onUpdate) {
      const platform = platformFromUrl(trimmed);
      onUpdate({ url: trimmed, ...(platform && { platform }) });
    } else if (onUpdate) {
      onUpdate({ url: trimmed || null });
    }
  }

  function handleTitleBlur() {
    if (onUpdate) onUpdate({ title: title.trim() || null });
  }

  return (
    <div
      className={cn(
        "relative flex h-full min-w-0 flex-col rounded-2xl border border-border/60 shadow-sm transition-shadow",
        config.tint || "bg-card",
        !isEditing && card.url && "cursor-pointer hover:shadow-md hover:border-border",
        compact ? "rounded-xl p-2" : "p-3"
      )}
    >
      {/* Full-card link overlay (public / non-editing) */}
      {!isEditing && card.url && (
        <a
          href={card.url}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 z-0"
          aria-label={displayTitle}
        />
      )}

      {/* Delete button (editing) */}
      {isEditing && onDelete && (
        <button
          type="button"
          onClick={onDelete}
          className={cn(
            "absolute z-20 rounded p-0.5 text-muted-foreground opacity-0 transition-opacity hover:bg-muted hover:text-foreground group-hover:opacity-100 [div:hover>&]:opacity-100",
            compact ? "right-1 top-1" : "right-2 top-2"
          )}
          aria-label="Delete"
        >
          <Trash2 className={cn(compact ? "size-3" : "size-3.5")} />
        </button>
      )}

      {/* Platform icon */}
      <div
        className={cn(
          "relative z-10 inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl",
          compact ? "mb-1 size-7" : "mb-2 size-9",
          showFavicon ? "bg-transparent" : config.bgColor,
          showFavicon ? "" : config.iconColor
        )}
      >
        {showFavicon ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={faviconUrl ?? ""}
            alt=""
            width={24}
            height={24}
            className={cn("object-contain", compact ? "size-5" : "size-6")}
            onError={() => setFaviconError(true)}
          />
        ) : (
          <span className={cn("flex items-center justify-center [&>svg]:size-full", compact ? "size-4" : "size-5")}>
            {config.icon}
          </span>
        )}
      </div>

      {/* Title */}
      {isEditing && onUpdate ? (
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={handleTitleBlur}
          placeholder="Link title"
          className={cn(
            "relative z-10 shrink-0 border-0 bg-transparent p-0 font-semibold shadow-none focus-visible:ring-0",
            compact ? "h-5 text-xs" : "h-6 text-sm"
          )}
        />
      ) : (
        <p
          className={cn(
            "relative z-10 shrink-0 truncate font-semibold leading-tight text-foreground",
            compact ? "text-xs" : "text-sm"
          )}
        >
          {displayTitle}
        </p>
      )}

      {/* Hostname / URL */}
      {isEditing && onUpdate ? (
        <Input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onBlur={handleUrlBlur}
          placeholder="https://..."
          className={cn(
            "relative z-10 shrink-0 mt-0.5 border-0 bg-transparent p-0 text-muted-foreground shadow-none placeholder:text-muted-foreground/60 focus-visible:ring-0",
            compact ? "h-4 text-[10px]" : "h-5 text-xs"
          )}
        />
      ) : (
        hostname && (
          <p
            className={cn(
              "relative z-10 shrink-0 truncate text-muted-foreground",
              compact ? "mt-0.5 text-[10px]" : "mt-0.5 text-xs"
            )}
          >
            {hostname}
          </p>
        )
      )}

      {/* CTA button */}
      {!isEditing && card.url && (
        <a
          href={ctaUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={cn(
            "relative z-10 mt-auto inline-flex w-fit shrink-0 items-center justify-center truncate rounded-lg font-semibold",
            compact ? "mt-1 px-2 py-0.5 text-[10px]" : "mt-2 px-3 py-1 text-xs",
            config.ctaBg,
            config.ctaText
          )}
        >
          {config.label}
        </a>
      )}
    </div>
  );
}
