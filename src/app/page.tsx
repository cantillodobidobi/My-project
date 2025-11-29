import Link from "next/link";
import Image from "next/image";           // <-- import Image here
import { Button } from "@/components/ui/button";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-100 text-gray-900 p-6">

      

        {/* Home Page Background Section */}
        <main className="flex flex-col items-center justify-center min-h-[70vh] p-6 rounded-xl shadow-lg text-white text-center mb-8"
              style={{
                background: "linear-gradient(to right, #0197b2, #ffd5d9)",
              }}
        >
          <h1 className="text-6xl font-bold mb-4"> I'm Nathaniel Cantillo</h1>
          <h1 className="text-5xl font-bold mb-6">Welcome to My Portfolio</h1>
          <h2 className="text-lg mb-6">Explore my projects and learn more about me!</h2>

          {/* 📌 Inserted Picture */}
          <Image
            src="/profile.jpg"          // Put your image in /public folder
            width={300}
            height={500}
            alt="Profile Picture"
            className="rounded-full shadow-xl border-4 border-white"
          />
        </main>

        {/* Render other pages */}
        {children}

      </body>
    </html>
  );
}