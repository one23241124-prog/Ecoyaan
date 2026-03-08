import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CheckoutProvider } from "@/context/CheckoutContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Ecoyaan – Checkout",
  description: "Sustainability made easy at checkout",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-color-scheme="light" style={{ colorScheme: "light", background: "#f8fafc" }}>
      <head>
        <meta name="color-scheme" content="light" />
      </head>
      <body style={{ background: "#f8fafc", color: "#111827" }}>
        {/* Shared Navbar */}
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              {/* Leaf icon */}
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14 4C14 4 6 8 6 16C6 20.4183 9.58172 24 14 24C18.4183 24 22 20.4183 22 16C22 8 14 4 14 4Z" fill="#16a34a" />
                <path d="M14 24V14" stroke="#bbf7d0" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M14 18C14 18 10 15 9 12" stroke="#bbf7d0" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              <div>
                <span className="font-extrabold text-gray-900 text-xl tracking-tight">Ecoyaan</span>
                <span className="block text-[10px] text-emerald-600 font-medium -mt-0.5 tracking-wide">Sustainability made easy</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><circle cx="6" cy="6" r="4"/></svg>
                Secure Checkout
              </span>
            </div>
          </div>
        </header>

        <CheckoutProvider>{children}</CheckoutProvider>

        {/* Footer */}
        <footer className="border-t border-gray-100 mt-16 py-8 text-center text-sm text-gray-400 bg-white">
          <p>© 2025 Ecoyaan · India&apos;s 1st GenAI-Powered Sustainable Marketplace</p>
          <p className="mt-1 text-xs">All transactions are encrypted and secure.</p>
        </footer>
      </body>
    </html>
  );
}
