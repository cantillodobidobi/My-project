import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function HobbiesPage() {
  const hobbies = [
    {
      name: "Coding",
      description: "I enjoy learning new programming languages and building projects.",
      icon: "/coding-icon.png", // Add an icon in /public
    },
    {
      name: "Gaming",
      description: "Playing strategy and adventure games to relax and challenge myself.",
      icon: "/gaming-icon.png",
    },
    {
      name: "Reading",
      description: "I love reading books about technology, personal growth, and fiction.",
      icon: "/reading-icon.png",
    },
    {
      name: "Traveling",
      description: "Exploring new places and experiencing different cultures.",
      icon: "/travel-icon.png",
    },
  ];

  return (
    <section className="w-full py-20 px-6">
      <div className="max-w-5xl mx-auto">

  
        {/* ⭐ Gradient Header */}
        <div
          className="rounded-3xl p-10 text-center shadow-xl mb-14"
          style={{
            background: "linear-gradient(to right, #0197b2, #ffd5d9)",
          }}
        >
          <h1 className="text-5xl font-extrabold text-white drop-shadow-lg">
            My Hobbies
          </h1>
          <p className="text-white/90 mt-3 text-lg">
            Things I love doing in my free time
          </p>
        </div>

        {/* ⭐ Hobbies Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {hobbies.map((hobby) => (
            <div
              key={hobby.name}
              className="bg-white rounded-3xl shadow-lg p-6 flex items-center gap-4"
            >
              <Image
                src={hobby.icon}
                alt={'${hobby.name} Icon'}
                width={60}
                height={60}
                className="rounded-full shadow"
              />
              <div>
                <h2 className="text-2xl font-bold text-gray-800">{hobby.name}</h2>
                <p className="text-gray-600 mt-1">{hobby.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}