import "./globals.css";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Nathaniel Cantillo Portfolio",
  description: "Portfolio of Nathaniel Cantillo - Web Developer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-100 text-gray-900 p-6">

        {/* ⭐ Global Navigation Bar */}
        <nav className="flex gap-4 mb-8 justify-center">
          <Button asChild><Link href="/">Home</Link></Button>
          <Button asChild><Link href="/about">About</Link></Button>
          <Button asChild><Link href="/education">Education</Link></Button>
          <Button asChild><Link href="/contact">Contact</Link></Button>
          <Button asChild><Link href="/hobbies">Hobbies</Link></Button>
        </nav>

        {/* ⭐ Page Content */}
        <main>{children}</main>

      </body>
    </html>
  );
}