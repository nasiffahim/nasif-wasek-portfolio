import React from "react";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import Logo from "../../../public/logo.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-8 px-6">
      <div className="w-11/12 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Left side - Name/Brand */}
          <div className="flex items-center space-x-3">
            <div>
              <img src={Logo} alt="" className="w-12 h-12"/>
            </div>

            <div>
              <div className="text-center md:text-left">
                <h3 className="text-lg font-semibold">Nasif Wasek Fahim</h3>
                <p className="text-gray-400 text-sm">Full Stack Developer</p>
              </div>
            </div>
          </div>

          {/* Center - Social Links */}
          <div className="flex space-x-6">
            <a
              href="https://github.com/nasiffahim"
              className="text-gray-400 hover:text-blue-500 transition-colors duration-200"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/nasif-wasek/"
              className="text-gray-400 hover:text-blue-500 transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://x.com/WasekFahim"
              className="text-gray-400 hover:text-blue-500 transition-colors duration-200"
              aria-label="Twitter"
            >
              <Twitter size={20} />
            </a>
            <a
              href="mailto:nasif.wasek@gmail.com"
              className="text-gray-400 hover:text-blue-500 transition-colors duration-200"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Bottom border line */}
        <div className="mt-6 pt-6 border-t border-gray-700 text-center text-gray-500 text-xs">
          <p>&copy; {currentYear} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
