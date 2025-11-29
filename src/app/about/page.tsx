import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <section className="w-full py-20 px-6">

    

      {/* ⭐ About Section */}
      <div
        className="max-w-5xl mx-auto rounded-3xl p-10 text-center shadow-xl"
        style={{
          background: "linear-gradient(to right, #0197b2, #ffd5d9)",
        }}
      >
        <h1 className="text-4xl font-bold text-white mb-4">About Me</h1>
        <p className="text-white text-lg">
          Hi! I'm currently learning web development and building my personal
          portfolio. I enjoy coding, design, and creating interactive websites.
        </p>
      </div>
    </section>
  );
}