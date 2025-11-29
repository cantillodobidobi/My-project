import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function EducationPage() {
  return (
    <section className="w-full py-20 px-6">
      <div className="max-w-5xl mx-auto">

      

        {/* Gradient Header */}
        <div
          className="rounded-3xl p-10 text-center shadow-xl mb-14"
          style={{
            background: "linear-gradient(to right, #0197b2, #ffd5d9)",
          }}
        >
          <h1 className="text-5xl font-extrabold text-white drop-shadow-lg">
            Education
          </h1>
          <p className="text-white/90 mt-3 text-lg">
            My academic journey and achievements
          </p>
        </div>

        {/* TIMELINE */}
        <div className="space-y-10">
          {/* ITEM 1 */}
          <div className="bg-white rounded-3xl shadow-lg p-8 flex items-center gap-6">
            <Image src="/elem.jpg" alt="School Logo" width={80} height={80} className="rounded-2xl shadow"/>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">San Isidro Elementary School</h2>
              <p className="text-gray-500 text-sm">2011-2018</p>
            </div>
          </div>

          {/* ITEM 2 */}
          <div className="bg-white rounded-3xl shadow-lg p-8 flex items-center gap-6">
            <Image src="/high school.jpg" alt="High School Logo" width={80} height={80} className="rounded-2xl shadow"/>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Cararayan National High School</h2>
              <p className="text-gray-600 font-semibold mt-1">CSS Strand</p>
              <p className="text-gray-500 text-sm">2018 – 2024</p>
            </div>
          </div>

          {/* ITEM 3 */}
          <div className="bg-white rounded-3xl shadow-lg p-8 flex items-center gap-6">
            <Image src="/ncf.jpg" alt="Junior High Logo" width={80} height={80} className="rounded-2xl shadow"/>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Naga College Foundation Inc.</h2>
              <p className="text-gray-600 font-semibold mt-1">Bachelor Of Science In Information Technology</p>
              <p className="text-gray-500 text-sm">2024 – Present</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}