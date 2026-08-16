"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n";

const navItems = [
  { key: "nav.home", href: "/" },
  { key: "nav.learn", href: "/learn" },
  { key: "nav.goals", href: "/goals" },
  { key: "nav.productivity", href: "/productivity" },
  { key: "nav.guide", href: "/guide" },
  { key: "nav.dashboard", href: "/dashboard" },
];

const languages = [
  { code: "en", flag: "🇬🇧", label: "English" },
  { code: "uz", flag: "🇺🇿", label: "O'zbek" },
  { code: "ru", flag: "🇷🇺", label: "Русский" },
  { code: "zh", flag: "🇨🇳", label: "中文" },
  { code: "fr", flag: "🇫🇷", label: "Français" },
];

export default function Navbar() {
  const { lang, setLang, t } = useI18n();
  const pathname = usePathname();
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentLang = languages.find((l) => l.code === lang);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-200/50 dark:border-white/10 backdrop-blur-md bg-white/70 dark:bg-slate-900/70 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <img className="w-36 h-auto object-contain" src="/images/logo.png" alt="logo" />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "nav-link-active dark:bg-white/20 text-slate-900 dark:text-white font-semibold"
                      : "text-slate-700 dark:text-slate-200 hover:bg-slate-500/10 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <span suppressHydrationWarning>{t(item.key)}</span>
                </Link>
              );
            })}
          </div>

          {/* Language Selector & Mobile Button */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-500/10 dark:hover:bg-white/10 transition text-sm font-medium"
              >
                <span suppressHydrationWarning>{currentLang?.flag}</span>
                <span className="hidden sm:inline"><span suppressHydrationWarning>{currentLang?.label}</span></span>
                <svg
                  className={`w-4 h-4 text-slate-500 dark:text-slate-400 transition-transform duration-200 ${
                    langOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-2 w-48 glass-card backdrop-blur-md rounded-xl shadow-xl py-2 z-50 border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-slate-900/95">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLang(l.code);
                        setLangOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-slate-500/10 dark:hover:bg-white/10 flex items-center gap-2 transition text-sm text-slate-800 dark:text-slate-100"
                    >
                      <span className="text-lg">{l.flag}</span> {l.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-slate-500/10 dark:hover:bg-white/10 text-slate-800 dark:text-white transition focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Top-Dropdown Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out border-b border-slate-200/50 dark:border-white/10 backdrop-blur-md bg-white/95 dark:bg-slate-900/95 ${
          mobileOpen ? "max-h-96 opacity-100 py-4" : "max-h-0 opacity-0 py-0"
        }`}
      >
        <div className="flex flex-col items-center gap-2 px-4">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`w-full text-center text-base font-medium py-2.5 px-4 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "bg-slate-900/10 dark:bg-white/20 text-slate-900 dark:text-white font-semibold shadow-sm"
                    : "text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-500/10 dark:hover:bg-white/10"
                }`}
              >
                <span suppressHydrationWarning>{t(item.key)}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}