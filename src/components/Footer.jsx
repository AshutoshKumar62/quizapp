import React from "react";
import { Globe, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  const socialIcons = [
    { icon: <Facebook size={20} />, link: "#" },
    { icon: <Instagram size={20} />, link: "#" },
    { icon: <Linkedin size={20} />, link: "#" },
    { icon: <Twitter size={20} />, link: "#" },
  ];

  const footerLinks = [
    "About Us",
    "Contact Us",
    "Privacy & Cookies Policy",
    "Terms and Conditions",
    "Disclaimer",
  ];

  return (
    <footer className="bg-[#491f8f] text-white py-8 px-6 md:px-16">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Language Selector */}
        <button className="flex items-center gap-2 bg-white/20 hover:bg-white/30 transition px-4 py-2 rounded-full">
          <Globe size={20} />
          English
        </button>

        {/* Social Icons */}
        <div className="flex gap-4">
          {socialIcons.map((item, i) => (
            <a
              key={i}
              href={item.link}
              className="h-10 w-10 flex items-center justify-center border rounded-md hover:bg-white/20 transition cursor-pointer"
            >
              {item.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm opacity-90">
          Quizard © 2025. All rights reserved.
        </p>

        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
          {footerLinks.map((link, i) => (
            <a key={i} href="#" className="hover:underline">
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
