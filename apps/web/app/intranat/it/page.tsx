"use client";

import Footer from "@/components/footer";
import React, { use, useRef } from "react";
import Header from "@/components/header";
import Image from "next/image";

const ITPage: React.FC = () => {
  const troubleshootingRef = useRef<HTMLDivElement>(null);
  const softwareSupportRef = useRef<HTMLDivElement>(null);
  const itToolsRef = useRef<HTMLDivElement>(null);
  
  const scrollToTroubleshooting = () => {
    troubleshootingRef.current?.scrollIntoView({ behavior: "smooth" });
    
  };
 
  const scrollToSoftwareSupport = () => {
    softwareSupportRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToITTools = () => {
    itToolsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  
  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-800 bg-gradient-to-b from-blue-50 to-gray-100">
      <Header title="BANIA" />
      <main className="flex-grow p-5">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold text-[#002f6c] mb-8 drop-shadow-lg">
            IT Support and Resources
          </h1>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            Access a wide range of IT support and resources to help you resolve technical issues and improve productivity.
          </p>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            Our IT department is here to assist you with troubleshooting, software installations, and system updates.
          </p>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            Below, you can explore the available tools and guides to enhance your IT experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-12 max-w-6xl mx-auto">
          <div className="bg-[#002f6c] p-8 rounded-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition duration-300"
              onClick={scrollToTroubleshooting}

            >
            <h3 className="text-3xl font-bold text-white mb-4">Troubleshooting</h3>
            <p className="text-white mb-4">
              Find solutions to common technical issues, including connectivity problems, hardware malfunctions, and software errors.
            </p>
            <ul className="text-white list-disc list-inside">
              <li>Network connectivity</li>
              <li>Hardware troubleshooting</li>
              <li>Software error fixes</li>
            </ul>
          </div>
          <div className="bg-[#002f6c] p-8 rounded-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition duration-300"
              onClick={scrollToSoftwareSupport}>
            <h3 className="text-3xl font-bold text-white mb-4">Software Support</h3>
            <p className="text-white mb-4">
              Get help with software installations, updates, and configurations to ensure smooth operation.
            </p>
            <ul className="text-white list-disc list-inside">
              <li>Software installation guides</li>
              <li>System updates</li>
              <li>Configuration tips</li>
            </ul>
          </div>
          <div className="bg-[#002f6c] p-8 rounded-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition duration-300"
              onClick={scrollToITTools}>
            <h3 className="text-3xl font-bold text-white mb-4">IT Tools</h3>
            <p className="text-white mb-4">
              Access tools and resources to improve your productivity, including remote access, file sharing, and collaboration platforms.
            </p>
            <ul className="text-white list-disc list-inside">
              <li>Remote access tools</li>
              <li>File sharing platforms</li>
              <li>Collaboration software</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8">
          <Image
            src="/it-support.jpg"
            alt="IT Support"
            width={200} height={100}
            className="w-full md:w-1/2 h-auto rounded-lg shadow-lg"
          />
          <div className="text-gray-700 text-lg leading-relaxed md:w-1/2">
            <h2 className="text-3xl font-bold text-blue-700 mb-4">Comprehensive IT Support</h2>
            <p>
              Our IT team is dedicated to providing you with the tools and support you need to succeed. From troubleshooting to advanced configurations, we've got you covered.
            </p>
            <p className="mt-4">
              Explore our resources to enhance your technical experience and ensure seamless operations across all your devices and platforms.
            </p>
          </div>
        </div>
        <div className="mt-16 max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#002f6c] mb-4">Contact IT Support</h2>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            If you need further assistance, please reach out to our IT support team.
          </p>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            We are here to help you with any technical issues or questions you may have.
          </p>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            You can contact us via email at <a href="mailto:"></a>
          </p>
        </div>
        <div ref={troubleshootingRef} className="mt-16 max-w-6xl mx-auto" id="troubleshooting">
          <h2 className="text-4xl font-bold text-[#002f6c] mb-8">Troubleshooting</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            Find solutions to common technical issues, including connectivity problems, hardware malfunctions, and software errors.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            At Bania, we rely on advanced technology every day — from the factory floor to the cloud. But when systems stall or tools don’t behave as expected, we make it easy to find fast, effective solutions. Our Troubleshooting Hub is your go-to resource for resolving technical hiccups and staying productive.
          </p>

          <h3 className="text-3xl font-bold text-[#002f6c] mb-4">Network Connectivity</h3>
          <ul className="text-gray-700 list-disc list-inside mb-6">
            <li>
              <strong>Wi-Fi or LAN not working?</strong> Start by checking your device’s network settings. Use the BaniaNet Diagnostics Tool to auto-detect common issues or ping the nearest router node.
            </li>
            <li>
              <strong>VPN access issues?</strong> Make sure you’re running the latest version of the BaniaSecure client. Reset credentials via MyAccess Portal if you've been inactive for more than 30 days.
            </li>
            <li>
              <strong>Sync delays or cloud app lag?</strong> Check the System Status Dashboard for service interruptions. Local caching may be in effect — reinitiate the sync manually via the BaniaSync utility.
            </li>
          </ul>

          <h3 className="text-3xl font-bold text-[#002f6c] mb-4">Hardware Troubleshooting</h3>
          <ul className="text-gray-700 list-disc list-inside mb-6">
            <li>
              <strong>Device won't start?</strong> Confirm battery or power cable functionality. For production devices, scan the QR code on the unit to initiate a diagnostic request.
            </li>
            <li>
              <strong>Peripheral not detected?</strong> Double-check driver installations via the Device Manager. Use BaniaDriverSync to auto-repair common USB or display port issues.
            </li>
            <li>
              <strong>Thermal or performance issues?</strong> Open BaniaCare to view temperature, fan, and resource load stats. If alerts are triggered, a ticket is auto-generated to IT Field Support.
            </li>
          </ul>

          <h3 className="text-3xl font-bold text-[#002f6c] mb-4">Software Error Fixes</h3>
          <ul className="text-gray-700 list-disc list-inside mb-6">
            <li>
              <strong>System crashes or error messages?</strong> Use the built-in BaniaLogs tool to export your last session data and attach it to your support ticket for faster resolution.
            </li>
            <li>
              <strong>Application not launching?</strong> Clear local cache, check for updates in the BaniaAppStore, and review firewall settings. Reinstall only if advised in your app-specific FAQ.
            </li>
            <li>
              <strong>License or access denied?</strong> Most access issues are resolved by syncing your role profile via the MyBaniaID portal. You can also request elevated access with manager approval.
            </li>
          </ul>

          <p className="text-gray-700 text-lg leading-relaxed">
            Need help beyond these steps? Reach out via the Bania HelpDesk Portal or start a live chat with a support specialist. Most tickets are resolved within 4 business hours — because we know every minute counts.
          </p>
        </div>
        <hr className="my-8 border-gray-300" />
        <div ref={softwareSupportRef} className="mt-16 max-w-6xl mx-auto" id="software-support">
          <h2 className="text-4xl font-bold text-[#002f6c] mb-8">Software Support</h2>

          <h3 className="text-3xl font-bold text-[#002f6c] mb-4">Software Installation Guides</h3>
          <ul className="text-gray-700 list-disc list-inside mb-6">
            <li>
              <strong>Standard Setup Packages:</strong> Download pre-configured bundles tailored to your role: Engineering Suite, Admin Pack, Production Tools, or Sales Kit — all available through the BaniaAppStore.
            </li>
            <li>
              <strong>Step-by-Step Manuals:</strong> Find illustrated installation guides for each approved application, including internal tools like FleetOS, TrackLogic, and BlueprintXR.
            </li>
            <li>
              <strong>IT-Free Installs:</strong> Most Bania-issued devices support self-installation with built-in integrity checks. Just follow the quick-start wizard, and you're good to go.
            </li>
          </ul>

          <h3 className="text-3xl font-bold text-[#002f6c] mb-4">System Updates</h3>
          <ul className="text-gray-700 list-disc list-inside mb-6">
            <li>
              <strong>BaniaAutoUpdate:</strong> Our central update tool handles patches, version upgrades, and security fixes — automatically, or on your schedule.
            </li>
            <li>
              <strong>Update Status Checker:</strong> Unsure if you're on the latest version? Use UpdateView to see version history, release notes, and mandatory compliance deadlines.
            </li>
            <li>
              <strong>Offline Update Support:</strong> For field teams with limited connectivity, we provide USB-based update kits with step-by-step offline instructions.
            </li>
          </ul>

          <h3 className="text-3xl font-bold text-[#002f6c] mb-4">Configuration Tips</h3>
          <ul className="text-gray-700 list-disc list-inside mb-6">
            <li>
              <strong>App Optimization Profiles:</strong> Choose from pre-tested configurations for specific tasks (e.g. 3D rendering, telematics analysis, supply planning), ensuring maximum stability and speed.
            </li>
            <li>
              <strong>Permission & Access Settings:</strong> Manage software permissions through MyBaniaID. Most access level changes require line manager approval and sync within 15 minutes.
            </li>
            <li>
              <strong>Customization Guides:</strong> Learn how to personalize dashboards, adjust notifications, or enable integrations with productivity tools like BaniaChat, SyncPoint, or AutoFlow.
            </li>
          </ul>

          <p className="text-gray-700 text-lg leading-relaxed">
            Need personalized help? Our Software Support Team is available via live chat, video call, or ticket — just launch BaniaHelpDesk from your device. Most issues are resolved the same day, so you can focus on what really matters.
          </p>
        </div>
        <hr className="my-8 border-gray-300" />
            <div ref={itToolsRef} className="mt-16 max-w-6xl mx-auto" id="it-tools">
              <div>
                <h2 className="text-4xl font-bold text-[#002f6c] mb-8">IT Tools</h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  Access tools and resources to improve your productivity, including remote access, file sharing, and collaboration platforms.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  At Bania, we believe that productivity shouldn't be limited by location or device. That’s why we equip every employee with powerful, secure, and easy-to-use IT tools — tailored to the way we work. Whether you're on-site, at home, or on the move, these resources keep you connected, collaborative, and in control.
                </p>

                <h3 className="text-3xl font-bold text-[#002f6c] mb-4">Remote Access Tools</h3>
                <ul className="text-gray-700 list-disc list-inside mb-6">
                  <li>
                    <strong>BaniaConnect VPN:</strong> Our enterprise-grade VPN provides encrypted access to internal systems. Use the BaniaConnect app for one-click sign-in with biometric or token-based authentication.
                  </li>
                  <li>
                    <strong>Virtual Desktops (VDI):</strong> Access your Bania work environment from any device, with full functionality and secure storage — ideal for contractors, field engineers, or global teams.
                  </li>
                  <li>
                    <strong>Mobile Work Kits:</strong> Pre-configured tablets and laptops with offline sync and auto-backup, built for secure access in low-connectivity environments.
                  </li>
                </ul>

                <h3 className="text-3xl font-bold text-[#002f6c] mb-4">File Sharing Platforms</h3>
                <ul className="text-gray-700 list-disc list-inside mb-6">
                  <li>
                    <strong>BaniaDrive:</strong> Our internal cloud platform supports version control, real-time collaboration, and full compliance with EU data regulations. Sync files seamlessly across devices.
                  </li>
                  <li>
                    <strong>External File Portal:</strong> Share large files with partners or vendors through our encrypted, access-controlled portal. Includes audit trails and automatic expiry for sensitive data.
                  </li>
                  <li>
                    <strong>AutoSync Libraries:</strong> Department-specific folders with role-based access, pre-synced for fast loading and instant collaboration across teams and time zones.
                  </li>
                </ul>

                <h3 className="text-3xl font-bold text-[#002f6c] mb-4">Collaboration Software</h3>
                <ul className="text-gray-700 list-disc list-inside mb-6">
                  <li>
                    <strong>BaniaChat:</strong> A secure, integrated messaging tool with channels, threads, polls, and real-time translation for global teams. Linked directly to project folders and dashboards.
                  </li>
                  <li>
                    <strong>CollabSpace:</strong> Virtual whiteboards, design sprints, brainstorming rooms, and agile boards — all in one place. Used across engineering, UX, and product planning teams.
                  </li>
                  <li>
                    <strong>Meeting Essentials:</strong> BaniaMeet (our branded Zoom alternative) is integrated with calendars, smart scheduling, and auto-transcription. Recordings auto-save to project folders on BaniaDrive.
                  </li>
                </ul>

                <p className="text-gray-700 text-lg leading-relaxed">
                  Need help setting up or optimizing these tools? Visit the Bania IT Hub for tutorials, how-to videos, and live chat with a digital workplace expert. Because the right tools should never slow you down — they should power you up.
                </p>
              </div>
              <hr className="my-8 border-gray-300" />
        </div>


      </main>
      <Footer />
    </div>
  );
};

export default ITPage;
