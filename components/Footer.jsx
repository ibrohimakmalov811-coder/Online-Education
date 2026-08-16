"use client";

import { useI18n } from "@/lib/i18n";
import Link from "next/link";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="relative z-10 border-t border-white/20 mt-20">
      <div className="footer-line border-t border-gray-200">
        
      </div>
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex flex-col md:flex-row justify-between items-center  gap-4">
           <Link href="/" className="flex items-center gap-2">
            <img className="w-36 h-auto object-contain" src="/images/logo.png" alt="logo" />
          </Link>
          <div className="text-sm text-muted"><span suppressHydrationWarning>{t("footer.text")}</span></div>
          <div className="flex gap-4 text-sm text-muted">
            <span>© 2026 LumiOS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
