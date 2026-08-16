"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";

export default function HomePage() {
  const { t } = useI18n();

  return (
    <>
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 aurora-bg opacity-10" />

        <div className="absolute top-20 left-10 w-20 h-20 glass-card rounded-2xl flex items-center justify-center animate-float opacity-60">
          <span className="text-3xl">📚</span>
        </div>
        <div className="absolute top-40 right-16 w-16 h-16 glass-card rounded-xl flex items-center justify-center animate-float-delayed opacity-60">
          <span className="text-2xl">🎯</span>
        </div>
        <div className="absolute bottom-32 left-1/4 w-24 h-24 glass-card rounded-2xl flex items-center justify-center animate-float-slow opacity-60">
          <span className="text-3xl">💡</span>
        </div>
        <div className="absolute bottom-20 right-1/4 w-14 h-14 glass-card rounded-xl flex items-center justify-center animate-float opacity-60" style={{ animationDelay: "1.5s" }}>
          <span className="text-2xl">🚀</span>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full text-sm font-medium text-secondary mb-8 animate-slide-up">
            <span className="w-2 h-2 animate-pulse rounded-full bg-green-400 animate-pulse" />
            <span className="animate-pulse"><span suppressHydrationWarning>{t("home.badge")}</span></span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight animate-slide-up stagger-1">
            <span><span suppressHydrationWarning>{t("home.title1")}</span></span><br />
            <span className="bg-gradient-to-r from-electric via-violet to-cyan bg-clip-text text-transparent">
              <span suppressHydrationWarning>{t("home.title2")}</span>
            </span>
          </h1>

          <p className="text-lg md:text-xl text-secondary mb-10 max-w-2xl mx-auto animate-slide-up stagger-2">
            <span suppressHydrationWarning>{t("home.subtitle")}</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up stagger-3">
            <Link href="/goals" className="btn-primary text-lg">
              <span suppressHydrationWarning>{t("home.cta1")}</span>
            </Link>
            <Link href="/learn" className="btn-secondary text-lg">
              <span suppressHydrationWarning>{t("home.cta2")}</span>
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto animate-slide-up stagger-4">
            <div className="glass-card rounded-2xl p-4 text-center">
              <div className="text-2xl font-bold text-electric">50+</div>
              <div className="text-sm text-muted"><span suppressHydrationWarning>{t("home.stat1")}</span></div>
            </div>
            <div className="glass-card rounded-2xl p-4 text-center">
              <div className="text-2xl font-bold text-violet">200+</div>
              <div className="text-sm text-muted"><span suppressHydrationWarning>{t("home.stat2")}</span></div>
            </div>
            <div className="glass-card rounded-2xl p-4 text-center">
              <div className="text-2xl font-bold text-cyan">5</div>
              <div className="text-sm text-muted"><span suppressHydrationWarning>{t("home.stat3")}</span></div>
            </div>
            <div className="glass-card rounded-2xl p-4 text-center">
              <div className="text-2xl font-bold text-purple">∞</div>
              <div className="text-sm text-muted"><span suppressHydrationWarning>{t("home.stat4")}</span></div>
            </div>
          </div>
        </div>
      </div>

      <div className="py-20 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4"><span suppressHydrationWarning>{t("home.features_title")}</span></h2>
        <p className="text-secondary text-center mb-12 max-w-2xl mx-auto"><span suppressHydrationWarning>{t("home.features_subtitle")}</span></p>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="glass-card rounded-2xl p-6 hover:glass-card-hover">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-electric to-cyan flex items-center justify-center text-white text-xl mb-4">🗺️</div>
            <h3 className="text-xl font-bold mb-2"><span suppressHydrationWarning>{t("home.feat1_title")}</span></h3>
            <p className="text-secondary text-sm"><span suppressHydrationWarning>{t("home.feat1_desc")}</span></p>
          </div>
          <div className="glass-card rounded-2xl p-6 hover:glass-card-hover">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet to-purple flex items-center justify-center text-white text-xl mb-4">✅</div>
            <h3 className="text-xl font-bold mb-2"><span suppressHydrationWarning>{t("home.feat2_title")}</span></h3>
            <p className="text-secondary text-sm"><span suppressHydrationWarning>{t("home.feat2_desc")}</span></p>
          </div>
          <div className="glass-card rounded-2xl p-6 hover:glass-card-hover">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink to-violet flex items-center justify-center text-white text-xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-2"><span suppressHydrationWarning>{t("home.feat3_title")}</span></h3>
            <p className="text-secondary text-sm"><span suppressHydrationWarning>{t("home.feat3_desc")}</span></p>
          </div>
        </div>
      </div>
    </>
  );
}
