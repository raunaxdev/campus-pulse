export const instant = false;
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import { AuthProvider } from "@/context/AuthContext";
import AuthGate from "@/components/AuthGate";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CampusPulse — Student Productivity & Community",
  description: "Exam cheat sheets, study tools, notes, and streaks built for college students.",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#4f46e5",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 text-slate-900 antialiased`}>
        <AuthProvider>
          <AuthGate>
            <main className="mx-auto min-h-screen max-w-md bg-white pb-20 shadow-sm">
              {children}
            </main>
            <BottomNav />
          </AuthGate>
        </AuthProvider>
      </body>
    </html>
  );
}