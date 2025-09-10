"use client";

import Footer from "@/components/footer";
import React from "react";
import Header from "@/components/header";
import Image from "next/image";

const MarketingPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-800 bg-gradient-to-b from-blue-50 to-gray-100">
      <Header title="BANIA" />
      <main className="flex-grow p-5">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold text-[#002f6c] mb-8 drop-shadow-lg">
            Marketing Materials and Campaign Tools
          </h1>
          <p className="text-black text-lg mb-6 leading-relaxed">
            Access a wide range of marketing materials and tools to support your campaigns and promotional efforts.
          </p>
          <p className="text-black text-lg mb-6 leading-relaxed">
            Our resources are designed to help you create impactful marketing strategies and achieve your goals effectively.
          </p>
          <p className="text-black text-lg mb-6 leading-relaxed">
            Below, you can explore the available tools and templates to enhance your marketing initiatives.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-12 max-w-6xl mx-auto">
          <div className="bg-[#002f6c] p-8 rounded-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition duration-300">
            <h3 className="text-3xl font-bold text-white mb-4">Templates</h3>
            <p className="text-white mb-4">
              Download customizable templates for presentations, brochures, and social media posts. These templates are designed to save you time and ensure consistency in your branding.
            </p>
            <ul className="text-white list-disc list-inside">
              <li>Presentation templates</li>
              <li>Brochure designs</li>
              <li>Social media graphics</li>
            </ul>
          </div>
          <div className="bg-[#002f6c] p-8 rounded-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition duration-300">
            <h3 className="text-3xl font-bold text-white mb-4">Campaign Guidelines</h3>
            <p className="text-white mb-4">
              Learn about best practices and guidelines for running successful marketing campaigns. These guidelines will help you stay on track and achieve your campaign goals.
            </p>
            <ul className="text-white list-disc list-inside">
              <li>Step-by-step campaign planning</li>
              <li>Branding and messaging tips</li>
              <li>Compliance and legal considerations</li>
            </ul>
          </div>
          <div className="bg-[#002f6c] p-8 rounded-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition duration-300">
            <h3 className="text-3xl font-bold text-white mb-4">Analytics Tools</h3>
            <p className="text-white mb-4">
              Access tools to measure the performance of your campaigns and optimize your strategies. Use these tools to gain insights and make data-driven decisions.
            </p>
            <ul className="text-white list-disc list-inside">
              <li>Real-time campaign tracking</li>
              <li>Performance dashboards</li>
              <li>Optimization recommendations</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8">
          <Image
            src="/marketing-strategy.jpg"
            alt="Marketing Strategy"
            width={200} height={100}
            className="w-full md:w-1/2 h-auto rounded-lg shadow-lg"
          />
          <div className="text-black text-lg leading-relaxed md:w-1/2">
            <h2 className="text-3xl font-bold text-blue-700 mb-4"> Marketing Strategies</h2>
            <p>
              Our marketing team provides you with the resources and tools to create impactful campaigns. From templates to analytics, we ensure your success.
            </p>
            <p className="mt-4">
              Leverage our expertise to enhance your marketing efforts and achieve your business goals effectively.
            </p>
            <p className="mt-4">
              If you have any questions or need assistance, feel free to reach out to our marketing team for support.
            </p>
          </div>
        </div>
        <div className="mt-16 max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8">
          <Image
            src="/Bania.png"
            alt="Branding and Identity"
            width={200} height={100}
            className="w-full md:w-1/2 h-auto rounded-lg shadow-lg"
          />
          <div className="text-black text-lg leading-relaxed md:w-1/2">
            <h2 className="text-3xl font-bold text-blue-700 mb-4">Branding and Identity</h2>
            <p>
              Establish a strong brand identity with our comprehensive branding resources. From logos to style guides, we help you maintain consistency across all platforms.
            </p>
            <p className="mt-4">
              Use our tools to create a memorable brand presence that resonates with your audience and strengthens your market position.
            </p>
            <p className="mt-4">
              For additional support, contact our branding team to ensure your materials align with our brand standards.
            </p>
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
};

export default MarketingPage;
