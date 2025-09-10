"use client";

import Footer from "@/components/footer";
import React from "react";
import Header from "@/components/header";
import Image from "next/image";

const EventsPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-800 bg-gradient-to-b from-purple-50 to-gray-100">
      <Header title="BANIA" />
      <main className="flex-grow p-5">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold text-[#002f6c] mb-8 drop-shadow-lg">
            Upcoming Company Events
          </h1>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            Stay connected and engaged with BANIA's upcoming events, activities, and gatherings.
          </p>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            From team-building activities to training sessions, explore opportunities to connect with colleagues and grow professionally.
          </p>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            Below, you can find details about our upcoming events and how you can participate.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-12 max-w-6xl mx-auto">
          <div className="bg-[#002f6c] p-8 rounded-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition duration-300">
            <h3 className="text-3xl font-bold text-white mb-4">Annual Company Meeting</h3>
            <p className="text-white mb-4">
              Join us for our annual company meeting to discuss achievements, goals, and future plans.
            </p>
            <ul className="text-white list-disc list-inside">
              <li>Date: March 15, 2025</li>
              <li>Location: BANIA Headquarters</li>
              <li>Time: 10:00 AM - 2:00 PM</li>
            </ul>
          </div>
          <div className="bg-[#002f6c] p-8 rounded-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition duration-300">
            <h3 className="text-3xl font-bold text-white mb-4">Team-Building Retreat</h3>
            <p className="text-white mb-4">
              Strengthen bonds with your colleagues through fun and engaging team-building activities.
            </p>
            <ul className="text-white list-disc list-inside">
              <li>Date: April 10-12, 2025</li>
              <li>Location: Mountain Resort</li>
              <li>Activities: Workshops, outdoor games, and networking</li>
            </ul>
          </div>
          <div className="bg-[#002f6c] p-8 rounded-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition duration-300">
            <h3 className="text-3xl font-bold text-white mb-4">Training Sessions</h3>
            <p className="text-white mb-4">
              Enhance your skills with our professional training sessions led by industry experts.
            </p>
            <ul className="text-white list-disc list-inside">
              <li>Date: Weekly (Every Friday)</li>
              <li>Location: Online (Zoom)</li>
              <li>Topics: Leadership, technical skills, and more</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8">
          <Image
            src="/team-event.jpg"
            alt="Team Event"
            width={200} height={100}
            className="w-full md:w-1/2 h-auto rounded-lg shadow-lg"
          />
          <div className="text-gray-700 text-lg leading-relaxed md:w-1/2">
            <h2 className="text-3xl font-bold text-[#002f6c] mb-4">Exciting Team Events</h2>
            <p>
              Join us for our upcoming team events designed to foster collaboration, creativity, and camaraderie among colleagues.
            </p>
            <p className="mt-4">
              These events are a great opportunity to connect with your peers, share ideas, and build lasting relationships.
            </p>
            <p className="mt-4">
              Don't miss out on the fun and engaging activities we have planned for you!
            </p>
          </div>
        </div>
        <div className="mt-16 max-w-6xl mx-auto text-center bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-4xl font-bold text-[#002f6c] mb-6">Contact Us for More Information</h2>
          <p className="text-gray-600 text-lg mb-4 leading-relaxed">
            For more details about our upcoming events, please reach out to the HR department or visit our internal portal.
          </p>
          <p className="text-gray-600 text-lg mb-4 leading-relaxed">
            We look forward to seeing you at our events and hope you enjoy the opportunities to connect and grow with your colleagues.
          </p>
          <p className="text-gray-600 text-lg mb-4 leading-relaxed">
            If you have any questions or suggestions for future events, feel free to share your thoughts with us.
          </p>
        </div>

        <div className="mt-16 max-w-6xl mx-auto text-center bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-4xl font-bold text-[#002f6c] mb-6">Stay Updated</h2>
          <p className="text-gray-600 text-lg mb-4 leading-relaxed">
            Keep an eye on our internal communication channels for updates on upcoming events, activities, and important announcements.
          </p>
          <p className="text-gray-600 text-lg mb-4 leading-relaxed">
            We are committed to providing you with the best experiences and opportunities for professional development.
          </p>
          <p className="text-gray-600 text-lg mb-4 leading-relaxed">
            Thank you for being a part of the BANIA family, and we look forward to seeing you at our events!
          </p>
        </div>

      </main>
      <Footer />
    </div>
  );
};

export default EventsPage;
