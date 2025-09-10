import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#002f6c] text-white p-4 flex items-center justify-center w-full">
      <p className="text-sm">
        © {new Date().getFullYear()} Bania. All rights reserved.
      </p>
      <p className="text-sm ml-4">
        Developed by prompardini-enginiri
        </p>
    </footer>
  );
};

export default Footer;