"use client";
import { Button } from "@repo/ui/components/button";
import React from "react";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import Image from "next/image";

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  const router = useRouter();
  const pathname = usePathname();

  const handleLoginClick = () => {
    router.push("/intranat");
  };

  const handleHomeClick = () => {
    if (pathname.startsWith("/intranat")) {
      router.push("/intranat");
    } else {
      router.push("/");
    }
  };

  return (
    <header className="bg-[#002F6C] text-white p-6 flex items-center justify-between sticky top-0 z-50 w-full shadow-lg">
      <h1
        className="text-4xl font-extrabold tracking-wide hover:text-[#00c4d8] transition duration-300 cursor-pointer"
        onClick={handleHomeClick}
      >
        {title}
      </h1>
        
      <nav className="flex items-center gap-6">
       
        <div className="flex items-center gap-2">
           {!pathname.startsWith("/intranat") && (
          <Button
            className="bg-[#00ADB5] text-[#222831] px-5 py-2 rounded-full hover:bg-[#00c4d8] hover:scale-105 transition duration-300 shadow-md"
            onClick={handleLoginClick}
          >
            Login
          </Button>
        )}
          <Button
            className="bg-[#002F6C] text-white px-5 py-2 rounded-full hover:bg-[#00c4d8] hover:scale-105 transition duration-300 shadow-md"
            onClick={handleHomeClick}
          >
            Home
          </Button>
          <Image
            src="/banialoga.jpg" 
            alt="Bania Logo"
            width={55} 
            height={55} 
            className="rounded-full cursor-pointer" 
            onClick={handleHomeClick}
            

          />
        </div>

        
      </nav>
    </header>
  );
};

export default Header;