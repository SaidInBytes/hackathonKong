import { Button } from "@repo/ui/components/button";
import Image from "next/image";
import React from "react";

const Main: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center bg-[#faf7f4] text-[#EEEEEE] p-8 min-h-screen">

      <Image src="/Bania.png" alt="Bania Logo" width={200} height={100} className="mb-5 w-75 h-auto" />

      <h1 className="text-5xl font-extrabold mb-6 text-center text-black">
        Welcome to <span className="text-[#002e52]">Bania</span>
      </h1>


      <p className="text-lg text-center max-w-2xl mb-8 text-black">
        Discover the power of modern web development with our tools and resources.
        Build faster, smarter, and better with <span className="text-[#002e52] font-bold">Bania</span>.
      </p>


      <div className="flex gap-6">
        <Button className="bg-[#002e52] text-white px-6 py-3 rounded-full hover:bg-[#00c4d8]  hover:scale-105 transition duration-300 shadow-lg">
          Get Started
        </Button>
        <Button className="bg-transparent border-2 border-[#002e52] text-black px-6 py-3 rounded-full hover:bg-[#002e52] hover:text-white hover:scale-105 transition duration-300 shadow-lg">
          Learn More
        </Button>
      </div>
    </main>
  );
};

export default Main;
