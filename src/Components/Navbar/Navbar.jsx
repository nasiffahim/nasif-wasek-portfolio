import React from "react";
import { NavLink } from "react-router";
import Logo from "../../../public/logo.png";

export default function Navbar() {
  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const Links = (
    <>
      <a
        href="#about"
        onClick={(e) => scrollToSection(e, "about")}
        className="block py-1 px-4 rounded-lg transition-all duration-300 hover:text-[#4ADE80] hover:bg-gray-700/30 text-gray-300"
      >
        <li>About Me</li>
      </a>
      <a
        href="#skills"
        onClick={(e) => scrollToSection(e, "skills")}
        className="block py-1 px-4 rounded-lg transition-all duration-300 hover:text-[#4ADE80] hover:bg-gray-700/30 text-gray-300"
      >
        <li>Skills</li>
      </a>
      <a
        href="#education"
        onClick={(e) => scrollToSection(e, "education")}
        className="block py-1 px-4 rounded-lg transition-all duration-300 hover:text-[#4ADE80] hover:bg-gray-700/30 text-gray-300"
      >
        <li>Education</li>
      </a>
      <a
        href="#experience"
        onClick={(e) => scrollToSection(e, "experience")}
        className="block py-1 px-4 rounded-lg transition-all duration-300 hover:text-[#4ADE80] hover:bg-gray-700/30 text-gray-300"
      >
        <li>Experience</li>
      </a>
      <a
        href="#projects"
        onClick={(e) => scrollToSection(e, "projects")}
        className="block py-1 px-4 rounded-lg transition-all duration-300 hover:text-[#4ADE80] hover:bg-gray-700/30 text-gray-300"
      >
        <li>Projects</li>
      </a>
      <a
        href="#contact"
        onClick={(e) => scrollToSection(e, "contact")}
        className="block py-1 px-4 rounded-lg transition-all duration-300 hover:text-[#4ADE80] hover:bg-gray-700/30 text-gray-300"
      >
        <li>Contact</li>
      </a>
    </>
  );

  return (
    <nav className="bg-gray-900 shadow-lg border-b border-gray-800 py-3 sticky top-0 z-50">
      <div className="w-11/12 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="flex items-center">
            <NavLink to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10">
                <img
                  src={Logo}
                  alt="Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-2xl font-bold text-white">Nasif's Den</span>
            </NavLink>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-full px-8 py-2 border border-gray-700/50">
              <ul className="flex items-center space-x-2 list-none">{Links}</ul>
            </div>
          </div>

          {/* Download CV Button - Desktop */}
          <div className="hidden lg:block">
            <a
              href="/Nasif-Wasek-Fahim-Resume.pdf"
              download="Nasif_Wasek_Resume.pdf"
              className="bg-gradient-to-r from-[#4ADE80] to-[#22D3EE] text-white px-6 py-2 rounded-full font-semibold hover:from-[#3FBF6F] hover:to-[#1DB8D1] transition-all duration-300 hover:shadow-lg transform hover:scale-105"
            >
              Download Resume
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              type="button"
              className="text-gray-300 hover:text-white focus:outline-none focus:text-white p-2"
              onClick={() => {
                const menu = document.getElementById("mobile-menu");
                menu.classList.toggle("hidden");
              }}
            >
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div id="mobile-menu" className="lg:hidden hidden">
          <div className="px-2 pt-2 pb-3 space-y-2 sm:px-3 bg-gray-800 rounded-lg mt-2 mb-4">
            <ul className="list-none space-y-1">{Links}</ul>
            <div className="pt-4 border-t border-gray-700">
              <div className="w-full text-center bg-gradient-to-r from-[#4ADE80] to-[#22D3EE] text-white px-6 py-2 rounded-full font-semibold hover:from-[#3FBF6F] hover:to-[#1DB8D1] transition-all duration-300">
                <a
                  href="/Nasif-Wasek-Fahim-Resume.pdf"
                  download="Nasif_Wasek_Resume.pdf"
                  // className="w-full bg-gradient-to-r from-[#4ADE80] to-[#22D3EE] text-white px-6 py-2 rounded-full font-semibold hover:from-[#3FBF6F] hover:to-[#1DB8D1] transition-all duration-300"
                >
                  Download Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
