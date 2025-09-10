"use client";

import Footer from "@/components/footer";
import React from "react";
import Header from "@/components/header";
import Image from "next/image";

const TrainingPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-800 bg-gradient-to-b from-green-50 to-gray-100">
      <Header title="BANIA" />
      <main className="flex-grow p-5">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold text-[#002f6c] mb-8 drop-shadow-lg">
            Training Resources and Opportunities
          </h1>
          <p className="text-blacktext-lg mb-6 leading-relaxed">
            Explore a variety of training resources to enhance your skills and grow professionally.
          </p>
          <p className="text-blacktext-lg mb-6 leading-relaxed">
            Our training programs are designed to help you achieve your career goals and stay updated with the latest industry trends.
          </p>
          <p className="text-blacktext-lg mb-6 leading-relaxed">
            Below, you can find details about our training sessions, workshops, and online courses.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-12 max-w-6xl mx-auto">
          <div className="bg-[#002f6c] p-8 rounded-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition duration-300">
            <h3 className="text-3xl font-bold text-white mb-4">Leadership Training</h3>
            <p className="text-white mb-4">
              Develop your leadership skills with our comprehensive training programs designed for aspiring and current leaders.
            </p>
            <ul className="text-white list-disc list-inside">
              <li>Date: March 20, 2025</li>
              <li>Location: BANIA Training Center</li>
              <li>Topics: Team management, decision-making, and communication</li>
            </ul>
          </div>
          <div className="bg-[#002f6c] p-8 rounded-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition duration-300">
            <h3 className="text-3xl font-bold text-white mb-4">Technical Skills Workshops</h3>
            <p className="text-white mb-4">
              Enhance your technical expertise with hands-on workshops led by industry experts.
            </p>
            <ul className="text-white list-disc list-inside">
              <li>Date: April 5-7, 2025</li>
              <li>Location: Online (Zoom)</li>
              <li>Topics: Software development, data analysis, and cloud computing</li>
            </ul>
          </div>
          <div className="bg-[#002f6c] p-8 rounded-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition duration-300">
            <h3 className="text-3xl font-bold text-white mb-4">Online Courses</h3>
            <p className="text-white mb-4">
              Access a wide range of online courses to learn at your own pace and convenience.
            </p>
            <ul className="text-white list-disc list-inside">
              <li>Available 24/7</li>
              <li>Topics: Marketing, finance, and personal development</li>
              <li>Certification upon completion</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8">
          <Image
            src="/training-session.jpg"
            alt="Training Session"
            className="w-full md:w-1/2 h-auto rounded-lg shadow-lg"
          />
          <div className="text-gray-700 text-lg leading-relaxed md:w-1/2">
            <h2 className="text-3xl font-bold text-blue-700 mb-4">Interactive Training Sessions</h2>
            <p>
              Join our interactive training sessions to gain hands-on experience and practical knowledge in various fields.
            </p>
            <p className="mt-4">
              These sessions are designed to provide you with the tools and techniques needed to excel in your career.
            </p>
            <p className="mt-4">
              Don't miss the opportunity to learn from industry experts and network with peers.
            </p>
            <p className="mt-4">
              For more information about upcoming training sessions, please check our training calendar or contact the HR department.
            </p>
            <p className="mt-4">
              We look forward to seeing you at our training events and helping you achieve your professional goals!
            </p>
          </div>
        </div>
        <div className="mt-16 max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8">
          <Image
            src="/team-collaboration.png"
            alt="Team Collaboration"
            className="w-full md:w-1/2 h-auto rounded-lg shadow-lg"
          />
          <div className="text-gray-700 text-lg leading-relaxed md:w-1/2">
            <h2 className="text-3xl font-bold text-blue-700 mb-4">Team Collaboration and Learning</h2>
            <p>
              Collaborate with your team members and learn together through group training sessions and workshops.
            </p>
            <p className="mt-4">
              Our training programs are designed to foster teamwork and enhance communication skills.
            </p>
            <p className="mt-4">
              Take advantage of these opportunities to build strong relationships and improve team dynamics.
            </p>
            <p className="mt-4">
              If you have any questions or need assistance, feel free to reach out to our training department for support.
            </p>

          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TrainingPage;
