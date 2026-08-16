"use client";

import { useI18n } from "@/lib/i18n";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="relative z-10 border-t border-white/20 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-electric to-violet flex items-center justify-center text-white font-bold text-sm">
              L
            </div>
            <span className="font-bold text-lg">
              Lumi<span className="text-electric">OS</span>
            </span>
          </div>
          <div className="text-sm text-muted"><span suppressHydrationWarning>{t("footer.text")}</span></div>
          <div className="flex gap-4 text-sm text-muted">
            <span>© 2026 LumiOS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
