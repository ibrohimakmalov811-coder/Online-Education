import { Inter } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuroraBackground from "@/components/AuroraBackground";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "LumiOS — Personal Learning Operating System",
  description: "Turn your learning goals into roadmaps, your roadmaps into tasks, and your tasks into real progress.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <I18nProvider>
          <AuroraBackground />
          <Navbar />
          <main className="relative z-10 pt-16 min-h-screen">
            {children}
          </main>
          <Footer />
        </I18nProvider>
      </body>
    </html>
  );
}
