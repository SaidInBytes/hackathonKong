"use client";

import { Input } from "@repo/ui/components/input";
import { Button } from "@repo/ui/components/button";
import Image from "next/image";
import Footer from "@/components/footer";
import React from "react";
import Header from "@/components/header";
import { useRouter } from "next/navigation";

interface Card {
  title: string;
  description: string;
  link?: string;
}

const Intranat: React.FC = () => {
  const router = useRouter();

  const cards: Card[] = [
    { title: "HR Policies", description: "View and download company HR policies.", link: "/intranat/hr" },
    { title: "IT Support", description: "Get help with technical issues and IT resources.", link: "/intranat/it" },
    { title: "Company News", description: "Stay updated with the latest company news.", link: "/intranat/news" },
    { title: "Marketing", description: "Access marketing materials and campaign tools.", link: "/intranat/marketing" },
    { title: "Training Resources", description: "Access training materials and courses.", link: "/intranat/training" },
    { title: "Company Events", description: "Learn about upcoming company events.", link: "/intranat/events" },
  ];

  const handleCardClick = (link: string) => {
    router.push(link);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FFFFFF] text-[#002F6C]">
      <Header title="BANIA" />

      <main className="flex-grow flex flex-col items-center">
        <div className="w-full bg-[#002F6C] py-12">
          <div className="flex w-full max-w-6xl mx-auto items-center sm:items-start">
            <div className="w-full sm:w-1/2 flex flex-col justify-center items-center sm:items-start text-[#FFFFFF]">
                <Image
                  src="/ai.png"
                  alt="AI Illustration"
                  className="w-75 h-auto"
                  width={250}
                  height={250}
                />
                <h1 className="text-4xl font-extrabold mb-2 text-center sm:text-right sm:ml-15">AGENTRA</h1>
            
              <h2 className="text-3xl font-bold mb-6 text-center sm:text-left">How can I help you?</h2>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Input
                  type="text"
                  placeholder="Search for resources, policies, or help..."
                  className="w-full max-w-md px-6 py-3 rounded-full shadow-md text-white focus:outline-none"
                />
                <Button className="bg-[#00ADB5] text-[#FFFFFF] px-6 py-3 rounded-full shadow-md hover:bg-[#00c4d8] transition duration-300">
                  Search
                </Button>
              </div>
              <div className="flex flex-col gap-2 mt-4 items-center sm:items-start">
                {["How many vacation days do I get?", "How to reset my password?", "Where can I find HR policies?"].map(
                (question, index) => (
                <div
                key={index}
                className="bg-[#FFFFFF] text-[#002F6C] px-4 py-1  rounded-full shadow-md cursor-pointer hover:bg-[#00ADB5] hover:text-white transition duration-300"
                
            >
              {question}
            </div>
          )
        )}
      </div>
            </div>
            <div className="w-full sm:w-1/2 flex justify-center sm:justify-end hidden sm:block">
              <Image
                src="/laptop.png"
                alt="Intranet Illustration"
                className="w-full h-auto"
                width={150}
                height={150}
              />
            </div>
          </div>
        </div>

        


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl mt-12 mb-12">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-[#002F6C] text-[#FFFFFF] p-6 rounded-md shadow-lg hover:scale-105 transition-transform duration-300 flex justify-between items-center"
              onClick={() => card.link ? handleCardClick(card.link) : null}
            >
              <div>
                <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                <p className="text-sm">{card.description}</p>
              </div>

              {card.title === "HR Policies" && (
                <Image src="/Clipboard.svg" alt="Clipboard Icon" width={200} height={100} className="w-9 h-9" />
              )}
              {card.title === "IT Support" && (
                <Image src="/Monitor.svg" alt="Monitor Icon" width={200} height={100} className="w-9 h-9" />
              )}
              {card.title === "Company News" && (
                <Image src="/Bell.svg" alt="Bell Icon" width={200} height={100} className="w-9 h-9" />
              )}
              {card.title === "Marketing" && (
                <Image src="/Activity.svg" alt="Activity Icon" width={200} height={100} className="w-9 h-9" />
              )}
              {card.title === "Company Events" && (
                <Image src="/Calendar.svg" alt="Calendar Icon" width={200} height={100} className="w-9 h-9" />
              )}
              {card.title === "Training Resources" && (
                <Image src="/BookOpen.svg" alt="Book Icon" width={200} height={100} className="w-9 h-9" />
              )}
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Intranat;