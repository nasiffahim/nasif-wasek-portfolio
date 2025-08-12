import React, { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Twitter,
  FileText,
  Download,
  Code2,
  Palette,
  Database,
  Smartphone,
  Monitor,
} from "lucide-react";
import ProImage from "../../../public/profileImage.png";

export default function Banner() {
  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const backgroundIcons = [
    { Icon: Code2, top: "10%", left: "8%", delay: 0, size: 24 },
    { Icon: Palette, top: "25%", left: "15%", delay: 2, size: 20 },
    { Icon: Database, top: "45%", left: "5%", delay: 4, size: 28 },
    { Icon: Smartphone, top: "65%", left: "12%", delay: 1, size: 22 },
    { Icon: Monitor, top: "80%", left: "10%", delay: 3, size: 26 },
    { Icon: Code2, top: "15%", right: "8%", delay: 1.5, size: 22 },
    { Icon: Database, top: "35%", right: "12%", delay: 3.5, size: 24 },
    { Icon: Palette, top: "55%", right: "6%", delay: 0.5, size: 26 },
    { Icon: Smartphone, top: "75%", right: "15%", delay: 2.5, size: 20 },
  ];

  return (
    <div className="relative flex flex-col items-center justify-center gap-8 p-6 sm:p-8 lg:p-16 bg-gradient-to-br from-slate-800 to-teal-900 text-white min-h-screen overflow-hidden">
      {/* Animated Background Icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {backgroundIcons.map((item, index) => {
          const { Icon, top, left, right, delay, size } = item;
          return (
            <div
              key={index}
              className={`absolute opacity-10 text-green-400 animate-float`}
              style={{
                top,
                left: left || "auto",
                right: right || "auto",
                animationDelay: `${delay}s`,
                animationDuration: `${4 + (index % 3)}s`,
              }}
            >
              <Icon
                size={size}
                className="animate-spin-slow hover:animate-bounce transition-all duration-300"
                style={{
                  animationDuration: `${8 + (index % 4)}s`,
                  animationDirection: index % 2 === 0 ? "normal" : "reverse",
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-green-400 rounded-full opacity-30 animate-float-random"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center w-full max-w-6xl mx-auto relative z-20 gap-8 lg:gap-12">
        {/* Left Content Section */}
        <div
          className={`flex flex-col gap-4 sm:gap-6 max-w-none lg:max-w-lg z-10 text-center lg:text-left transition-all duration-1000 transform ${
            isVisible
              ? "translate-x-0 opacity-100"
              : "-translate-x-10 opacity-0"
          }`}
        >
          {/* Greeting */}
          <h2
            className="text-base sm:text-lg text-gray-300 animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Hi there, I am
          </h2>

          {/* Main heading - Name */}
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-2 animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <span className="text-green-400 animate-glow">Nasif Wasek</span>
            <span className="text-white">Fahim</span>
          </h1>

          {/* Designation */}
          <h3
            className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-200 mt-2 animate-fade-in-up"
            style={{ animationDelay: "0.6s" }}
          >
            Full Stack Developer
          </h3>

          {/* Description */}
          <p
            className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-md mx-auto lg:mx-0 animate-fade-in-up"
            style={{ animationDelay: "0.8s" }}
          >
            I build customisable and responsive web application
          </p>

          {/* Social Links */}
          <div
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-4 justify-center lg:justify-start animate-fade-in-up"
            style={{ animationDelay: "1s" }}
          >
            <a
              href="https://github.com/nasiffahim"
              className="flex items-center justify-center lg:justify-start gap-2 text-green-400 hover:text-green-300 transition-all duration-300 font-medium hover:scale-110 group"
              aria-label="Visit my GitHub profile"
            >
              <Github
                size={20}
                className="group-hover:rotate-12 transition-transform duration-300"
              />
              <span>Github</span>
            </a>
            <a
              href="https://www.linkedin.com/in/nasif-wasek/"
              className="flex items-center justify-center lg:justify-start gap-2 text-green-400 hover:text-green-300 transition-all duration-300 font-medium hover:scale-110 group"
              aria-label="Connect with me on LinkedIn"
            >
              <Linkedin
                size={20}
                className="group-hover:rotate-12 transition-transform duration-300"
              />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://x.com/WasekFahim"
              className="flex items-center justify-center lg:justify-start gap-2 text-green-400 hover:text-green-300 transition-all duration-300 font-medium hover:scale-110 group"
              aria-label="Follow me on Twitter"
            >
              <Twitter
                size={20}
                className="group-hover:rotate-12 transition-transform duration-300"
              />
              <span>Twitter</span>
            </a>
          </div>

          {/* Action buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 mt-6 animate-fade-in-up"
            style={{ animationDelay: "1.2s" }}
          >
            {/* View Resume */}
            <button
              onClick={() => setIsOpen(true)}
              className="flex items-center justify-center gap-2 px-6 sm:px-8 py-3 bg-green-400 text-gray-900 font-semibold rounded-full hover:bg-green-300 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-400/25 group w-full sm:w-auto"
              aria-label="View my resume"
            >
              <FileText
                size={18}
                className="group-hover:scale-110 transition-transform duration-300"
              />
              View Resume
            </button>

            {/* Download Resume */}
            <a
              href="/Nasif-Wasek-Fahim-Resume.pdf"
              download="Nasif_Wasek_Resume.pdf"
              className="flex items-center justify-center gap-2 px-6 sm:px-8 py-3 text-white border border-gray-600 rounded-full hover:border-green-400 hover:text-green-400 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-400/25 group w-full sm:w-auto"
              aria-label="Download my resume"
            >
              <Download
                size={18}
                className="group-hover:scale-110 transition-transform duration-300"
              />
              Download Resume
            </a>
          </div>
        </div>

        {/* Right side with image */}
        <div
          className={`relative z-10 flex justify-center lg:justify-end transition-all duration-1000 transform ${
            isVisible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
          }`}
          style={{ animationDelay: "0.6s" }}
        >
          {/* Decorative background shape */}
          <div className="absolute -top-10 -right-10 w-60 sm:w-80 h-60 sm:h-80 bg-gradient-to-br from-green-400 to-yellow-400 rounded-full opacity-20 blur-3xl animate-pulse-slow"></div>
          <div
            className="absolute -bottom-5 -left-5 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-tr from-teal-400 to-cyan-400 rounded-full opacity-30 blur-2xl animate-pulse-slow"
            style={{ animationDelay: "2s" }}
          ></div>

          {/* Profile image container */}
          <div className="relative" style={{ animationDelay: "1s" }}>
            <div className="w-48 h-48 sm:w-64 sm:h-64 lg:w-120 lg:h-120 rounded-full overflow-hidden border-4 border-gray-600 shadow-2xl hover:border-green-400 transition-all duration-500 hover:shadow-green-400/25 hover:scale-105 group">
              <img
                src={ProImage}
                alt="Nasif Wasek Fahim"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              {/* Overlay effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-yellow-400/10 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }

        @keyframes float-random {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
            opacity: 0.3;
          }
          25% {
            transform: translateY(-10px) translateX(5px);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-20px) translateX(-5px);
            opacity: 0.3;
          }
          75% {
            transform: translateY(-10px) translateX(10px);
            opacity: 0.6;
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.4;
            transform: scale(1.1);
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes glow {
          0%,
          100% {
            text-shadow: 0 0 10px rgba(34, 197, 94, 0.5);
          }
          50% {
            text-shadow: 0 0 20px rgba(34, 197, 94, 0.8),
              0 0 30px rgba(34, 197, 94, 0.6);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-random {
          animation: float-random 4s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }

        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }
      `}</style>

      {/* Modal for viewing PDF */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-4xl h-full max-h-[90vh] relative">
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 z-10"
            >
              ✕
            </button>

            {/* PDF Viewer */}
            <iframe
              src="/Nasif-Wasek-Fahim-Resume.pdf"
              title="Resume"
              className="w-full h-full rounded-b-lg"
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
}