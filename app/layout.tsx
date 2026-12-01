import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ravindra Reddy · Software & Makers",
  description:
    "Personal site for Ravindra Reddy showcasing software projects and hardware makers builds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-zinc-50 text-zinc-900">
        <div className="flex min-h-screen flex-col">
          <header className="border-b border-zinc-200 bg-white/80 backdrop-blur">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
              <Link href="/" className="text-sm font-semibold tracking-tight">
                Ravindra Reddy
              </Link>
              <nav className="flex items-center gap-4 text-xs font-medium text-zinc-600">
                <Link
                  href="/software"
                  className="hover:text-zinc-900 hover:underline underline-offset-4"
                >
                  Software
                </Link>
                <Link
                  href="/makers"
                  className="hover:text-zinc-900 hover:underline underline-offset-4"
                >
                  Makers
                </Link>
              </nav>
            </div>
          </header>

          <main className="mx-auto flex w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
            {children}
          </main>

          <footer className="border-t border-zinc-200 bg-white">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 text-xs text-zinc-500 sm:px-6 lg:px-8">
              <span>© {new Date().getFullYear()} Ravindra Reddy</span>
              <div className="flex items-center gap-4">
                <a
                  href="https://github.com/your-username"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-zinc-700"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/your-handle"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-zinc-700"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
