"use client";

import * as Popover from "@radix-ui/react-popover";
import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLang } from "@/lib/i18n";
import { setTheme, useTheme } from "@/lib/dash/theme";
import { startTour } from "@/lib/dash/tour";

const NAV = [
  { href: "/", label: "Dashboard" },
  { href: "/methodology/", label: "Methodology" },
  { href: "/sources/", label: "Sources" },
];

export function SiteHeader() {
  const path = usePathname() ?? "/";
  const onDashboard = path === "/";
  const onStory = path.startsWith("/story");
  return (
    <header className="no-print sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur supports-[backdrop-filter]:bg-surface/80">
      <div className={`${onDashboard ? "dash" : "wrap"} flex h-14 items-center justify-between gap-2 sm:gap-3`}>
        <div className="flex min-w-0 items-center gap-3 sm:gap-5">
          <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2.5" aria-label="Qatar 2030 Skills Intelligence, dashboard">
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
              <rect width="24" height="24" rx="6" fill="#8A1538" />
              <path d="M8 4.5 L12 7 L8 9.5 L12 12 L8 14.5 L12 17 L8 19.5" stroke="#fff" strokeWidth="1.7" fill="none" strokeLinejoin="round" />
            </svg>
            <span className="hidden truncate text-[0.9375rem] font-semibold tracking-tight text-fg sm:inline">
              Qatar 2030 <span className="font-normal text-fg-3">Skills Intelligence</span>
            </span>
          </Link>
          <nav aria-label="Main">
            <ul className="flex items-center gap-0.5 text-[0.75rem] sm:text-[0.8125rem]">
              {NAV.map((n) => {
                const active = n.href === "/" ? onDashboard : path.startsWith(n.href.replace(/\/$/, ""));
                return (
                  <li key={n.href} className={n.href === "/" ? undefined : "hidden sm:block"}>
                    <Link
                      href={n.href}
                      aria-current={active ? "page" : undefined}
                      className={`rounded-lg px-1.5 py-1.5 transition-colors sm:px-2.5 hover:bg-surface-3 hover:text-fg ${active ? "bg-surface-3 font-semibold text-fg" : "font-medium text-fg-2"}`}
                    >
                      {n.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {onStory && <LangToggle />}
          <TourButton onDashboard={onDashboard} />
          <MoreMenu />
          {onDashboard && <ThemeToggle />}
        </div>
      </div>
    </header>
  );
}

const MENU: { title: string; links: { href: string; label: string; note: string }[] }[] = [
  {
    title: "Understand",
    links: [
      { href: "/methodology/", label: "Methodology & caveats", note: "How every number is calculated" },
      { href: "/sources/", label: "All 33 source records", note: "Every publication behind the data" },
      { href: "/explore/?view=tables", label: "Download the data", note: "The tables as CSV files" },
    ],
  },
  {
    title: "Read",
    links: [
      { href: "/story/", label: "The long-form story", note: "The findings, chapter by chapter" },
      { href: "/brief/", label: "Executive brief", note: "A short summary to print or save as PDF" },
      { href: "/explore/", label: "Evidence explorer", note: "Filter and compare the raw evidence" },
    ],
  },
];

/** The other pages of the site, in one menu at the top right. */
function MoreMenu() {
  const [open, setOpen] = useState(false);
  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger className="d-btn d-btn-sm max-sm:px-2" title="Methodology, sources, data and reports">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <span className="hidden sm:inline">More</span>
        <span className="sr-only sm:hidden">More pages</span>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="end"
          sideOffset={8}
          collisionPadding={12}
          className="d-card z-[60] w-[min(92vw,520px)] p-2 shadow-[var(--shadow-lg)] outline-none"
        >
          <nav aria-label="More pages" className="grid gap-1 sm:grid-cols-2">
            {MENU.map((g) => (
              <div key={g.title} className="p-1">
                <p className="d-eyebrow px-2 pb-1 pt-1.5">{g.title}</p>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-2 py-2 hover:bg-surface-2">
                        <span className="block text-[0.8125rem] font-medium text-fg">{l.label}</span>
                        <span className="block text-[0.75rem] leading-snug text-fg-3">{l.note}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

/** Starts the guided tour; from another page it opens the dashboard first. */
function TourButton({ onDashboard }: { onDashboard: boolean }) {
  const router = useRouter();
  return (
    <button
      type="button"
      data-tour="tour-button"
      className="d-btn d-btn-sm max-sm:px-2"
      title="A step-by-step guide to the dashboard"
      onClick={() => {
        startTour();
        if (!onDashboard) router.push("/");
      }}
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M9.6 9.2a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6" />
        <path d="M12 17v.1" />
      </svg>
      <span className="hidden sm:inline">Tour</span>
      <span className="sr-only sm:hidden">Tour</span>
      <span className="sr-only"> of the dashboard</span>
    </button>
  );
}

function ThemeToggle() {
  const theme = useTheme();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      className="d-btn d-icon d-btn-quiet"
      aria-label={dark ? "Switch to the light theme" : "Switch to the dark theme"}
      title={dark ? "Light theme" : "Dark theme"}
      onClick={() => setTheme(dark ? "light" : "dark")}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
        )}
      </svg>
    </button>
  );
}

function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label="Language" className="flex overflow-hidden rounded-lg border border-line-strong text-xs">
      <button type="button" onClick={() => setLang("en")} aria-pressed={lang === "en"} className={`px-2.5 py-1.5 ${lang === "en" ? "bg-invert text-on-invert" : "text-fg-2"}`}>
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("ar")}
        aria-pressed={lang === "ar"}
        lang="ar"
        className={`px-2.5 py-1.5 font-arabic ${lang === "ar" ? "bg-invert text-on-invert" : "text-fg-2"}`}
      >
        ع<span className="sr-only"> العربية (Arabic)</span>
      </button>
    </div>
  );
}
