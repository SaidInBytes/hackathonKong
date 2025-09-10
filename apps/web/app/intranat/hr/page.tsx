"use client";

import Footer from "@/components/footer";
import React, { useRef } from "react";
import Header from "@/components/header";
import Image from "next/image";

const HRPage: React.FC = () => {
  const policiesRef = useRef<HTMLDivElement>(null);
  const benefitsRef = useRef<HTMLDivElement>(null);
  const careerDevRef = useRef<HTMLDivElement>(null);

  const scrollToPolicies = () => {
    policiesRef.current?.scrollIntoView({ behavior: "smooth" }); 
  };
  const scrollToBenefits = () => {
    benefitsRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToCareerDev = () => {
    careerDevRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-800 bg-gradient-to-b from-green-50 to-gray-100">
      <Header title="BANIA" />
      <main className="flex-grow p-5">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold text-[#002f6c] mb-8 drop-shadow-lg">
            Human Resources Information and Tools
          </h1>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            Access a wide range of HR resources and tools to support your professional growth and workplace needs.
          </p>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            Our HR department is here to help you with policies, benefits, and career development opportunities.
          </p>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            Below, you can explore the available resources to enhance your experience as part of our team.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-12 max-w-6xl mx-auto">
          <div
            className="bg-[#002f6c] p-8 rounded-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition duration-300 cursor-pointer"
            onClick={scrollToPolicies} 
          >
            <h3 className="text-3xl font-bold text-white mb-4">HR Policies</h3>
            <p className="text-white mb-4">
              Learn about Banias company policies, including workplace guidelines, code of conduct, and compliance requirements.
            </p>
            <ul className="text-white list-disc list-inside">
              <li>Workplace guidelines</li>
              <li>Code of conduct</li>
              <li>Compliance policies</li>
            </ul>
          </div>
          <div className="bg-[#002f6c] p-8 rounded-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition duration-300"
            onClick={scrollToBenefits} // Lägg till klickhändelse
          >
            <h3 className="text-3xl font-bold text-white mb-4">Employee Benefits</h3>
            <p className="text-white mb-4">
              Explore the benefits available to you, including health insurance, retirement plans, and wellness programs.
            </p>
            <ul className="text-white list-disc list-inside">
              <li>Health insurance plans</li>
              <li>Retirement savings</li>
              <li>Wellness programs</li>
            </ul>
          </div>
          <div className="bg-[#002f6c] p-8 rounded-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition duration-300"
            onClick={scrollToCareerDev} 
          >
            <h3 className="text-3xl font-bold text-white mb-4">Career Development</h3>
            <p className="text-white mb-4">
              Access tools and resources to help you grow in your career, including training programs and mentorship opportunities.
            </p>
            <ul className="text-white list-disc list-inside">
              <li>Training programs</li>
              <li>Mentorship opportunities</li>
              <li>Skill development workshops</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8">
          <Image
            src="/teamwork.jpg"
            alt="Teamwork"
            width={200}
            height={100}
            className="w-full md:w-1/2 h-auto rounded-lg shadow-lg"
          />
          <div className="text-gray-700 text-lg leading-relaxed md:w-1/2">
            <h2 className="text-3xl font-bold text-[#002f6c] mb-4">Teamwork and Collaboration</h2>
            <p>
              Collaboration and teamwork are at the heart of our success. Together, we achieve more and create a positive impact.
            </p>
            <p className="mt-4">
              By fostering a culture of mutual respect and shared goals, we ensure that every team member feels valued and empowered to contribute their best.
            </p>
          </div>
        </div>

        <div className="mt-16 max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8">
          <Image
            src="/diversity.jpg"
            alt="Diversity and Inclusion"
            width={200}
            height={100}
            className="w-full md:w-1/2 h-auto rounded-lg shadow-lg"
          />
          <div className="text-gray-700 text-lg leading-relaxed md:w-1/2">
            <h2 className="text-3xl font-bold text-[#002f6c] mb-4">Diversity and Inclusion</h2>
            <p>
              We celebrate diversity and promote an inclusive workplace where everyone feels welcome and respected.
            </p>
            <p className="mt-4">
              Our commitment to diversity enriches our culture and drives innovation, making us a stronger organization.
            </p>
          </div>
        </div>
        
        
        
        <div ref={policiesRef} className="mt-16 max-w-6xl mx-auto " id="hr-policies">
          <h2 className="text-4xl font-bold text-[#002f6c] mb-8">HR Policies</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            Learn about Banias company policies, including workplace guidelines, code of conduct, and compliance requirements.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            At Bania, we believe that people come first — not just in words, but in action. Our HR policies are designed to create a workplace where safety, respect, and accountability are the foundation of everything we do. As a global leader in sustainable industrial transport solutions, we operate in complex environments — and our policies are built to support both operational excellence and human well-being.
          </p>

          <h3 className="text-3xl font-bold text-[#002f6c] mb-4">Workplace Guidelines</h3>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Our workplace is shaped by more than machines and meetings — it’s shaped by people. To support that, Bania has implemented comprehensive workplace guidelines focused on safety, inclusion, and collaboration.
          </p>
          <ul className="text-gray-700 list-disc list-inside mb-6">
            <li>
              <strong>Safety First:</strong> All Bania sites operate under the BaniaSafe™ framework — our internal safety system combining real-time reporting, monthly audits, and continuous training. Every employee, from intern to executive, is empowered to stop unsafe work.
            </li>
            <li>
              <strong>Smart Working Model:</strong> We offer flexibility with responsibility. Depending on role, employees can choose between hybrid, on-site, or fully remote setups. All flexible arrangements are supported with digital tools, wellbeing resources, and manager guidance.
            </li>
            <li>
              <strong>Inclusive by Design:</strong> We embed diversity and inclusion in everything we do — from recruitment and team design, to daily communication norms. Every new hire completes "Bias to Belonging," our mandatory training program.
            </li>
          </ul>

          <h3 className="text-3xl font-bold text-[#002f6c] mb-4">Code of Conduct</h3>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Our Code of Conduct defines the standards we expect from every employee, leader, and business partner. It’s grounded in our core values: Courage, Care, and Commitment.
          </p>
          <ul className="text-gray-700 list-disc list-inside mb-6">
            <li>
              <strong>Act with Integrity:</strong> Whether negotiating with a supplier, collaborating with a colleague, or communicating publicly, we act ethically and transparently.
            </li>
            <li>
              <strong>Lead by Example:</strong> Bania leaders are expected to model respectful behavior and create environments where feedback is welcome and concerns are addressed.
            </li>
            <li>
              <strong>Zero Tolerance:</strong> Harassment, bullying, discrimination, or retaliation are not accepted — under any circumstances. Violations are investigated thoroughly and confidentially.
            </li>
          </ul>

          <h3 className="text-3xl font-bold text-[#002f6c] mb-4">Compliance Policies</h3>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Operating globally means meeting — and often exceeding — legal and ethical standards. Bania’s compliance policies ensure we stay ahead in a fast-changing world.
          </p>
          <ul className="text-gray-700 list-disc list-inside mb-6">
            <li>
              <strong>Global Compliance Framework:</strong> We use the BaniaCompass™ tool to track and implement evolving compliance requirements across data privacy, trade law, and environmental regulation.
            </li>
            <li>
              <strong>Whistleblower Protection:</strong> Through our anonymous SpeakUp platform, employees and partners can safely report unethical behavior or regulatory breaches without fear of retaliation.
            </li>
            <li>
              <strong>Sustainability as Compliance:</strong> Under our GreenShift2028 roadmap, environmental compliance is integrated into every operational review, from procurement to emissions to partner audits.
            </li>
          </ul>

          <p className="text-gray-700 text-lg leading-relaxed">
            These policies aren’t just documents. They’re a shared commitment — from every part of Bania — to building a company where people are respected, processes are fair, and progress never compromises our values.
          </p>
          <hr className="my-8 border-gray-300" />
          
        </div>
                <div ref={benefitsRef} className="mt-16 max-w-6xl mx-auto" id="employee-benefits">
          <h2 className="text-4xl font-bold text-[#002f6c] mb-8">Employee Benefits</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            Explore the benefits available to you, including health insurance, retirement plans, and wellness programs.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            At Bania, we don’t just build sustainable transport solutions — we build sustainable careers. Our benefits are designed to support the whole person: your health, your future, and your everyday well-being. Whether you’re just starting out or planning your retirement, Bania provides tools, coverage, and programs that grow with you.
          </p>
        
          <h3 className="text-3xl font-bold text-[#002f6c] mb-4">Health Insurance Plans</h3>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Your health matters — to you, your loved ones, and to us. That’s why Bania offers comprehensive health insurance plans in every region where we operate.
          </p>
          <ul className="text-gray-700 list-disc list-inside mb-6">
            <li>
              <strong>Global Standard, Local Flexibility:</strong> All employees receive access to medical, dental, and vision coverage, tailored to local healthcare systems and personal needs.
            </li>
            <li>
              <strong>Mental Health Support:</strong> Our MindWell program includes 24/7 access to counseling services, mindfulness resources, and digital therapy tools. Mental health days are available and encouraged.
            </li>
            <li>
              <strong>Family Coverage:</strong> Eligible dependents — including partners and children — are included in our core medical plans. Parental support programs cover everything from pregnancy to parenting teens.
            </li>
          </ul>
        
          <h3 className="text-3xl font-bold text-[#002f6c] mb-4">Retirement Savings</h3>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Looking ahead starts now. Bania’s retirement savings options are designed to help you build long-term financial security — with support at every stage of your career.
          </p>
          <ul className="text-gray-700 list-disc list-inside mb-6">
            <li>
              <strong>Matched Pension Plans:</strong> In most locations, Bania matches employee contributions to pension or 401(k)-style plans, encouraging consistent savings over time.
            </li>
            <li>
              <strong>Financial Planning Tools:</strong> Employees have access to certified advisors, retirement calculators, and workshops on budgeting, investing, and future planning.
            </li>
            <li>
              <strong>Early Career Awareness:</strong> Through our FutureYou initiative, early-career employees receive onboarding that includes financial literacy training and personalized retirement goal-setting.
            </li>
          </ul>
        
          <h3 className="text-3xl font-bold text-[#002f6c] mb-4">Wellness Program</h3>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Well-being isn’t just a perk — it’s a performance driver. Our BaniaBalance wellness program helps employees stay energized, focused, and fulfilled.
          </p>
          <ul className="text-gray-700 list-disc list-inside mb-6">
            <li>
              <strong>On-Site & Digital Fitness:</strong> Depending on location, employees can access on-site gyms, personal training, yoga, or virtual fitness subscriptions — all covered or subsidized by Bania.
            </li>
            <li>
              <strong>Nutritional Support:</strong> Healthy meal options are available at major sites, along with meal planning consultations and access to dieticians.
            </li>
            <li>
              <strong>Lifestyle Incentives:</strong> Employees can earn wellness points through activity tracking, health screenings, or participating in team challenges — redeemable for extra time off, wellness gear, or charitable donations.
            </li>
          </ul>
        
          <p className="text-gray-700 text-lg leading-relaxed">
            Our benefits reflect who we are as a company: thoughtful, future-oriented, and deeply committed to the people who power our mission. At Bania, we care about your journey — both on and off the clock.
          </p>
          <hr className="my-8 border-gray-300" />
        </div>
                <div ref={careerDevRef} className="mt-16 max-w-6xl mx-auto" id="career-development">
          <h2 className="text-4xl font-bold text-[#002f6c] mb-8">Career Development</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-6 ">
            Access tools and resources to help you grow in your career, including training programs and mentorship opportunities.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            At Bania, we don’t just offer jobs — we build careers. Whether you’re assembling next-gen drivetrains, designing autonomous systems, or leading global operations, your growth is a priority. We invest in continuous learning, leadership development, and hands-on experiences that help you move forward — wherever you start.
          </p>
        
          <h3 className="text-3xl font-bold text-[#002f6c] mb-4">Training Programs</h3>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Learning never stops at Bania. From onboarding to executive education, our training programs are tailored to support every step of your journey.
          </p>
          <ul className="text-gray-700 list-disc list-inside mb-6">
            <li>
              <strong>BaniaStart:</strong> Our onboarding program goes beyond the basics — combining technical training, company culture deep-dives, and personal development planning.
            </li>
            <li>
              <strong>Role-specific Training:</strong> Whether you’re in engineering, production, logistics, or sales, you’ll have access to specialized learning paths built with industry experts.
            </li>
            <li>
              <strong>Digital Academy:</strong> Through our internal platform, BaniaLearn, employees can take self-paced courses in areas like AI, green logistics, leadership, and cybersecurity — anytime, anywhere.
            </li>
          </ul>
        
          <h3 className="text-3xl font-bold text-[#002f6c] mb-4">Mentorship Opportunities</h3>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Learning from others is one of the most powerful tools for growth. At Bania, we foster a mentorship culture grounded in openness, trust, and shared ambition.
          </p>
          <ul className="text-gray-700 list-disc list-inside mb-6">
            <li>
              <strong>BaniaMentor:</strong> A structured program that pairs employees across departments, roles, and generations — with quarterly meetups, goal-setting frameworks, and feedback loops.
            </li>
            <li>
              <strong>Peer Learning Pods:</strong> Cross-functional groups that meet monthly to share knowledge, troubleshoot challenges, and explore innovations together.
            </li>
            <li>
              <strong>Leadership Shadowing:</strong> High-potential employees can apply to spend time with senior leaders, gaining insight into strategic thinking and executive decision-making.
            </li>
          </ul>
        
          <h3 className="text-3xl font-bold text-[#002f6c] mb-4">Skill Development Workshops</h3>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            We believe in active, practical learning that translates into real-world impact. Our skill-building workshops focus on what matters most — today and tomorrow.
          </p>
          <ul className="text-gray-700 list-disc list-inside mb-6">
            <li>
              <strong>Innovation Labs:</strong> Collaborative workshops focused on prototyping, design thinking, and creative problem-solving — hosted in-house or with university partners.
            </li>
            <li>
              <strong>Soft Skills Bootcamps:</strong> Programs designed to build communication, negotiation, presentation, and emotional intelligence — tailored for both individual contributors and team leaders.
            </li>
            <li>
              <strong>Career Navigation Clinics:</strong> Quarterly sessions where employees can map out their next steps, learn how to apply internally, build personal brands, and explore lateral growth opportunities.
            </li>
          </ul>
        
          <p className="text-gray-700 text-lg leading-relaxed">
            Your career path at Bania isn’t linear — it’s dynamic, supported, and shaped by you. With the right tools, guidance, and encouragement, there’s no limit to how far you can go.
          </p>
        </div>
        <hr className="my-8 border-gray-300" />
        </main>
      <Footer />
    </div>
  );
};

export default HRPage;