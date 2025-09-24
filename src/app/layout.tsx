import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Faisal's Restaurant",
  description: "Delicious food and online ordering made easy",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <header className="bg-red-600 text-white p-4 shadow-md">
          <nav className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">Faisal's Restaurant 🍽️</h1>
            <div className="space-x-6 text-lg font-semibold">
              <Link href="/">Home</Link>
              <Link href="/menu">Menu</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </nav>
        </header>
        <main className="container mx-auto p-6">{children}</main>
        <footer className="bg-red-800 text-white text-center p-4 mt-10">
          © {new Date().getFullYear()} Faisal's Restaurant | All Rights Reserved
        </footer>
      </body>
    </html>
  );
}
