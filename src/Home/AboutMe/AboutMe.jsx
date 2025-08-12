import React, { useState, useEffect } from "react";
import {
  User,
  Code,
  Target,
  Heart,
  MapPin,
  BookOpen,
  Coffee,
  Gamepad2,
  ChevronRight,
  Briefcase,
  GraduationCap,
  Rocket,
} from "lucide-react";

const AboutMe = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const companies = [
    "Copotronic InfoSystems Ltd",
    "Pavilion",
    "IBCS-PRIMAX Software Limited",
    "Radiant Data Systems Ltd",
  ];

  const skills = [
    "MERN Stack",
    "JavaScript",
    "Python",
    "Database Management",
    "Full-Stack Development",
    "System Optimization",
  ];

  const interests = [
    { icon: Code, label: "Web Development" },
    { icon: BookOpen, label: "Problem Solving" },
    { icon: Rocket, label: "Emerging Tech" },
    { icon: MapPin, label: "Traveling" },
    { icon: Gamepad2, label: "Anime" },
    { icon: Coffee, label: "Cuisines" },
  ];

  const projects = [
    "Tourism Management Systems",
    "Online Learning Platforms",
    "E-commerce Solutions",
    "Secure Government Systems",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h2 className="text-5xl font-bold mb-4">
            <span className="text-white">About </span>
            <span className="text-teal-400">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-emerald-400 mx-auto rounded-full"></div>
        </div>

        {/* Tab Navigation */}
        <div
          className={`flex justify-center mb-12 transform transition-all duration-1000 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-full p-2 border border-slate-700 flex flex-wrap gap-2 max-w-full mx-4">
            {[
              { id: "overview", label: "Overview", icon: User },
              { id: "journey", label: "Journey", icon: Briefcase },
              { id: "passion", label: "Passion", icon: Heart },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-3 sm:px-6 py-2 sm:py-3 rounded-full font-medium transition-all duration-300 text-sm sm:text-base ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-lg"
                    : "text-slate-300 hover:text-teal-400"
                }`}
              >
                <tab.icon className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="whitespace-nowrap">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div
          className={`transform transition-all duration-1000 delay-400 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {activeTab === "overview" && (
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Main Introduction */}
              <div className="space-y-6">
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-teal-500/50 transition-all duration-500 group">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white ml-4">
                      Who I Am
                    </h3>
                  </div>
                  <p className="text-slate-300 leading-relaxed text-lg text-justify">
                    I am{" "}
                    <span className="text-teal-400 font-semibold">
                      Nasif Wasek Fahim
                    </span>
                    , a passionate and driven
                    <span className="text-emerald-400 font-semibold">
                      {" "}
                      Junior Software Engineer
                    </span>{" "}
                    with a strong commitment to building impactful, user-focused
                    digital solutions. I have cultivated skills across the MERN
                    stack, JavaScript, Python, and database management while
                    working on both client-focused projects and large-scale
                    enterprise systems. I take pride in writing clean, efficient
                    code and aiming to create solutions that are not only
                    functional but also intuitive and scalable.
                  </p>
                </div>

                <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-teal-500/50 transition-all duration-500 group">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <GraduationCap className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white ml-4">
                      Education
                    </h3>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    <span className="text-teal-400 font-semibold">
                      Computer Science and Engineering
                    </span>{" "}
                    from
                    <span className="text-emerald-400 font-semibold">
                      {" "}
                      East West University
                    </span>
                  </p>
                </div>
              </div>

              {/* Skills & Tech Stack */}
              <div className="space-y-6">
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-teal-500/50 transition-all duration-500 group">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Code className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white ml-4">
                      Tech Stack
                    </h3>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {skills.map((skill, index) => (
                      <div
                        key={skill}
                        className="flex items-center bg-slate-700/50 rounded-lg px-4 py-3 hover:bg-gradient-to-r hover:from-teal-600/20 hover:to-emerald-600/20 transition-all duration-300 transform hover:scale-105"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <ChevronRight className="w-4 h-4 text-teal-400 mr-2" />
                        <span className="text-slate-300 font-medium">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-teal-500/50 transition-all duration-500 group">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Target className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white ml-4">Goal</h3>
                  </div>
                  <p className="text-slate-300 leading-relaxed text-justify">
                    To continuously grow as a{" "}
                    <span className="text-teal-400 font-semibold">
                      full-stack developer
                    </span>
                    , mastering cutting-edge technologies and contributing to
                    projects that
                    <span className="text-emerald-400 font-semibold">
                      {" "}
                      solve real-world problems
                    </span>
                    .
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "journey" && (
            <div className="space-y-8">
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full flex items-center justify-center">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-white ml-4">
                    Professional Journey
                  </h3>
                </div>

                <p className="text-slate-300 text-lg leading-relaxed mb-8">
                  Throughout my professional journey, I have worked at leading
                  companies where I developed and customized features, optimized
                  system performance, enhanced user experiences, and
                  collaborated closely with clients.
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xl font-bold text-teal-400 mb-4">
                      Companies I've Worked With
                    </h4>
                    <div className="space-y-3">
                      {companies.map((company, index) => (
                        <div
                          key={company}
                          className="flex items-center bg-slate-700/30 rounded-lg px-4 py-3 hover:bg-gradient-to-r hover:from-teal-600/20 hover:to-emerald-600/20 transition-all duration-300 transform hover:scale-105"
                          style={{ animationDelay: `${index * 150}ms` }}
                        >
                          <div className="w-2 h-2 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full mr-4"></div>
                          <span className="text-slate-300 font-medium">
                            {company}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-emerald-400 mb-4">
                      Project Portfolio
                    </h4>
                    <div className="space-y-3">
                      {projects.map((project, index) => (
                        <div
                          key={project}
                          className="flex items-center bg-slate-700/30 rounded-lg px-4 py-3 hover:bg-gradient-to-r hover:from-emerald-600/20 hover:to-teal-600/20 transition-all duration-300 transform hover:scale-105"
                          style={{ animationDelay: `${index * 150 + 600}ms` }}
                        >
                          <ChevronRight className="w-4 h-4 text-emerald-400 mr-3" />
                          <span className="text-slate-300 font-medium">
                            {project}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "passion" && (
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-teal-500/50 transition-all duration-500">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white ml-4">
                    What Drives Me
                  </h3>
                </div>
                <p className="text-slate-300 leading-relaxed text-lg mb-6">
                  I thrive in dynamic environments where{" "}
                  <span className="text-teal-400 font-semibold">
                    innovation meets practicality
                  </span>
                  , and I am not afraid to step outside my comfort zone to
                  learn, adapt, and deliver results.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  My long-term dream is to build products that blend{" "}
                  <span className="text-emerald-400 font-semibold">
                    creativity and technology
                  </span>
                  , making a positive impact on both local and global
                  communities.
                </p>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-teal-500/50 transition-all duration-500">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
                    <Coffee className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white ml-4">
                    Beyond Code
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {interests.map((interest, index) => (
                    <div
                      key={interest.label}
                      className="flex items-center bg-slate-700/30 rounded-lg px-4 py-3 hover:bg-gradient-to-r hover:from-teal-600/20 hover:to-emerald-600/20 transition-all duration-300 transform hover:scale-105"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <interest.icon className="w-5 h-5 text-teal-400 mr-3" />
                      <span className="text-slate-300 font-medium text-sm">
                        {interest.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-teal-400 rounded-full animate-ping opacity-75"></div>
      <div className="absolute bottom-32 right-20 w-3 h-3 bg-emerald-400 rounded-full animate-pulse opacity-60"></div>
      <div className="absolute top-1/2 left-1/4 w-1 h-1 bg-teal-300 rounded-full animate-bounce opacity-80"></div>
    </div>
  );
};

export default AboutMe;
