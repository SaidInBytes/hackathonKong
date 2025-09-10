"use client";

import Footer from "@/components/footer";
import React from "react";
import Header from "@/components/header";
import Image from "next/image";

const NewsPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-800 bg-gradient-to-b from-yellow-50 to-gray-100">
      <Header title="BANIA" />
      <main className="flex-grow p-5">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold text-[#002f6c] mb-8 drop-shadow-lg">
            Latest News from BANIA
          </h1>
          <p className="text-black text-lg mb-6 leading-relaxed">
            Stay updated with the latest news, announcements, and updates from BANIA.
          </p>
          <p className="text-black text-lg mb-6 leading-relaxed">
            Explore company achievements, upcoming events, and important notices to stay informed.
          </p>
          <p className="text-black text-lg mb-6 leading-relaxed">
            Below, you can find the latest articles and updates curated for you.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-12 max-w-6xl mx-auto">
          <div className="bg-[#002f6c] p-8 rounded-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition duration-300">
            <h3 className="text-3xl font-bold text-white mb-4">Company Achievements</h3>
            <p className="text-white mb-4">
              Learn about BANIA's recent milestones, awards, and recognitions that showcase our growth and success.
            </p>
            <ul className="text-white list-disc list-inside">
              <li>New product launches</li>
              <li>Industry awards</li>
              <li>Community initiatives</li>
            </ul>
          </div>
          <div className="bg-[#002f6c] p-8 rounded-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition duration-300">
            <h3 className="text-3xl font-bold text-white mb-4">Upcoming Events</h3>
            <p className="text-white mb-4">
              Stay informed about upcoming company events, webinars, and team-building activities.
            </p>
            <ul className="text-white list-disc list-inside">
              <li>Annual company meeting</li>
              <li>Training sessions</li>
              <li>Community outreach programs</li>
            </ul>
          </div>
          <div className="bg-[#002f6c] p-8 rounded-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition duration-300">
            <h3 className="text-3xl font-bold text-white mb-4">Important Notices</h3>
            <p className="text-white mb-4">
              Read important updates and notices, including policy changes, system updates, and other critical information.
            </p>
            <ul className="text-white list-disc list-inside">
              <li>Policy updates</li>
              <li>System maintenance schedules</li>
              <li>Employee announcements</li>
            </ul>
          </div>
        </div>


        <div className="mt-16 max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8">
          <Image
            src="/ai-bot.jpg"
            alt="AI Assistent"
            width={200} height={100}
            className="w-full md:w-1/2 h-auto rounded-lg shadow-lg"
          />
          <div className="text-gray-700 text-lg leading-relaxed md:w-1/2">
            <h2 className="text-3xl font-bold text-blue-700 mb-4">Introducing Our AI Assistent</h2>
            <p>
              We are excited to announce the implementation of our new AI Assistent! This innovative tool is here to assist you with your queries and provide instant support.
            </p>
            <p className="mt-4">
              Whether you need help navigating our platform or have specific questions, the AI Assistent is available 24/7 to make your experience seamless.
            </p>
            <p className="mt-4">
              Try it out today and discover how it can enhance your productivity and efficiency!
            </p>
          </div>
        </div>

        <div className="mt-16 max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8">
          <Image
            src="/random-news.png"
            alt="Random News"
            width={200} height={100}
            className="w-full md:w-1/2 h-auto rounded-lg shadow-lg"
          />
          <div className="text-gray-700 text-lg leading-relaxed md:w-1/2">
            <h2 className="text-3xl font-bold text-blue-700 mb-4">Exciting Industry Update</h2>
            <p>
              In recent news, the tech industry has seen a groundbreaking development with the launch of a new platform that revolutionizes how businesses operate.
            </p>
            <p className="mt-4">
              This platform leverages cutting-edge technology to streamline workflows, enhance collaboration, and drive innovation across various sectors.
            </p>
            <p className="mt-4">
              Stay tuned for more updates as we explore how this development can benefit our organization and industry as a whole.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NewsPage;
