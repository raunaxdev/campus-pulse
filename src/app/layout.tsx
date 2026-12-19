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
  themeColor: "#070913",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark bg-[#070913]">
      <body className={`${inter.className} min-h-screen overflow-x-hidden bg-[#070913] text-slate-100 antialiased`}>
        <AuthProvider>
          <AuthGate>
            <div className="min-h-screen w-full bg-[#070913] pb-24">
              {children}
            </div>
            <BottomNav />
          </AuthGate>
        </AuthProvider>
      </body>
    </html>
  );
}