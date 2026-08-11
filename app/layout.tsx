import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "HuSec Protocol",
  description: "Universal Identity & Payment Protocol by HARKEIN SYNERGIES",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0D0D14] text-[#F9FAFB] min-h-screen flex flex-col antialiased">
        
        {/* NAVIGATION BAR */}
        <header className="sticky top-0 z-50 w-full border-b border-[#1F1F2E] bg-[#0D0D14]/80 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center gap-2">
                <span className="text-xl font-bold uppercase tracking-tighter text-[#F9FAFB]">HuSec</span>
              </Link>
              <nav className="hidden md:flex gap-6 text-sm font-medium text-[#6B7280]">
                <Link href="/" className="hover:text-[#F9FAFB] transition-colors">Home</Link>
                <Link href="/protocol" className="hover:text-[#F9FAFB] transition-colors">Protocol</Link>
                <Link href="/team" className="hover:text-[#F9FAFB] transition-colors">Team</Link>
                <Link href="/news" className="hover:text-[#F9FAFB] transition-colors">News</Link>
              </nav>
            </div>
            <div>
              <Button className="bg-[#A78BFA] text-[#0D0D14] hover:bg-[#A78BFA]/90">
                Launch App
              </Button>
            </div>
          </div>
        </header>

        {/* MAIN PAGE CONTENT */}
        <main className="flex-1">{children}</main>

        {/* FOOTER */}
        <footer className="border-t border-[#1F1F2E] bg-[#111118] py-12 mt-12">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 md:grid-cols-4 text-sm">
            <div>
              <h4 className="mb-4 font-bold text-[#F9FAFB]">HARKEIN SYNERGIES</h4>
              <p className="text-[#6B7280]">&copy; 2026 All rights reserved.</p>
            </div>
            <div>
              <h4 className="mb-4 font-semibold text-[#F9FAFB]">Products</h4>
              <ul className="space-y-2 text-[#6B7280]">
                <li><Link href="#" className="hover:text-[#A78BFA] transition-colors">HuSec App</Link></li>
                <li><Link href="#" className="hover:text-[#A78BFA] transition-colors">Protocol API</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold text-[#F9FAFB]">Developers</h4>
              <ul className="space-y-2 text-[#6B7280]">
                <li><Link href="#" className="hover:text-[#A78BFA] transition-colors">Documentation</Link></li>
                <li><Link href="#" className="hover:text-[#A78BFA] transition-colors">GitHub</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold text-[#F9FAFB]">Company</h4>
              <ul className="space-y-2 text-[#6B7280]">
                <li><Link href="/team" className="hover:text-[#A78BFA] transition-colors">Team</Link></li>
                <li><Link href="/news" className="hover:text-[#A78BFA] transition-colors">News</Link></li>
              </ul>
            </div>
          </div>
        </footer>
        
      </body>
    </html>
  );
}