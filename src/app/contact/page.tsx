import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <section className="w-full py-20 px-6">

  

      {/* ⭐ Contact Section */}
      <div
        className="max-w-5xl mx-auto rounded-3xl p-10 text-center shadow-xl"
        style={{
          background: "linear-gradient(to right, #0197b2, #ffd5d9)",
        }}
      >
        <h1 className="text-4xl font-bold text-white mb-8">Contact Me</h1>

        <div className="space-y-6">
          {/* Email */}
          <div className="flex items-center gap-4 justify-center">
            <Image
              src="/email-icon.png" // Add your email icon in /public
              alt="Email Icon"
              width={40}
              height={40}
            />
            <p className="text-white text-lg">
              Email:{" "}
              <a
                href="mailto:nmcantillo@gbox.ncf.edu.ph"
                className="underline font-semibold"
              >
                nmcantillo@gbox.ncf.edu.ph
              </a>
            </p>
          </div>

          {/* Facebook */}
          <div className="flex items-center gap-4 justify-center">
            <Image
              src="/facebook-icon.png" // Add Facebook icon in /public
              alt="Facebook Icon"
              width={40}
              height={40}
            />
            <p className="text-white text-lg">
              Facebook:{" "}
              <a
                href="https://m.me/nathaniel.cantillo.2024"
                target="_blank"
                className="underline font-semibold"
              >
                https://m.me/nathaniel.cantillo.2024
              </a>
            </p>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-4 justify-center">
            <Image
              src="/phone-icon.png" // Add Phone icon in /public
              alt="Phone Icon"
              width={40}
              height={40}
            />
            <p className="text-white text-lg">
              Phone:{" "}
              <a
                href="tel:09923292237"
                className="underline font-semibold"
              >
                09923292237
              </a>
            </p>
          </div>
        </div>
      </div>

    </section>
  );
}