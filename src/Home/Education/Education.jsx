import React from "react";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

export default function Education() {
  const educationData = [
    {
      degree: "B.Sc. in Computer Science and Engineering",
      institution: "East West University",
      location: "Dhaka, Bangladesh",
      year: "2017 – 2021",
      details:
        "Focused on software development, web technologies, and database management. Completed multiple academic projects during the time of University.",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Brahmanbaria Govt. College",
      location: "Brahmanbaria, Bangladesh",
      year: "2014 – 2015",
      details:
        "Science background with emphasis on mathematics, physics, and computer science fundamentals.",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Bangladesh Gas Fields School and College",
      location: "Brahmanbaria, Bangladesh",
      year: "2012 – 2013",
      details:
        "Science background with strong academic performance and early interest in programming.",
    },
  ];

  return (
    <div className="relative p-8 lg:p-16 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white min-h-screen">
      {/* Section Title */}
      <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">
        <span className="text-green-400">Education</span> Timeline
      </h2>

      {/* Education List */}
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        {educationData.map((edu, index) => (
          <div
            key={index}
            className="p-6 bg-slate-900/50 border border-gray-700 rounded-xl shadow-lg hover:border-green-400 hover:shadow-green-400/25 transition-all duration-300"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
              <h3 className="text-xl font-semibold text-green-400 flex items-center gap-2">
                <GraduationCap size={20} />
                {edu.degree}
              </h3>
              <span className="flex items-center gap-2 text-gray-400 text-sm">
                <Calendar size={16} />
                {edu.year}
              </span>
            </div>

            <p className="text-lg font-medium text-gray-200">{edu.institution}</p>
            <p className="flex items-center gap-2 text-gray-400 text-sm mb-3">
              <MapPin size={16} />
              {edu.location}
            </p>
            <p className="text-gray-300 leading-relaxed">{edu.details}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
