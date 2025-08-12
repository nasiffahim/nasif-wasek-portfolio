import React from 'react';
import { MapPin, Calendar, Building2, ChevronRight, Code, Users, TrendingUp, Phone } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      title: "Junior Software Engineer",
      company: "Copotronic InfoSystems Ltd",
      location: "Dhaka, Bangladesh",
      duration: "01/2025 – 06/2025",
      type: "Recent",
      description: "Developed custom features and improved performance by fixing bugs through thorough testing and debugging.",
      highlights: ["Custom Feature Development", "Performance Optimization", "Bug Fixing & Testing"],
      icon: <Code className="w-5 h-5" />
    },
    {
      id: 2,
      title: "Junior Software Engineer (Project-Based)",
      company: "Pavilion",
      location: "Dhaka, Bangladesh",
      duration: "09/2024 – 12/2024",
      type: "Previous",
      description: "Designed and implemented customized features in existing applications to fulfill client requirements and enhance user experience.",
      highlights: ["Custom Application Features", "Client Requirements", "User Experience Enhancement"],
      icon: <Building2 className="w-5 h-5" />
    },
    {
      id: 3,
      title: "Trainee Programmer",
      company: "IBCS-PRIMAX Software Limited",
      location: "Dhaka, Bangladesh",
      duration: "07/2023 – 06/2024",
      type: "Previous",
      description: "Improved overall system performance by optimizing code and troubleshooting issues during the development process.",
      highlights: ["System Performance Optimization", "Code Optimization", "Development Troubleshooting"],
      icon: <TrendingUp className="w-5 h-5" />
    },
    {
      id: 4,
      title: "Credential Analyst",
      company: "Radiant Data Systems Ltd.",
      location: "Dhaka, Bangladesh",
      duration: "07/2022 – 01/2023",
      type: "Previous",
      description: "Worked directly with foreign clients to gather and analyze project requirements through regular calls and detailed discussions.",
      highlights: ["Client Communication", "Requirements Analysis", "International Collaboration"],
      icon: <Phone className="w-5 h-5" />
    }
  ];

  const getTypeColor = (type) => {
    switch (type) {
      case 'Current':
        return 'bg-teal-500/20 text-teal-300 border-teal-500/30';
      case 'Recent':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
      default:
        return 'bg-slate-600/50 text-slate-300 border-slate-500/50';
    }
  };

  return (
    <section className="w-full py-16 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/20 text-teal-300 rounded-full text-sm font-medium mb-4 border border-teal-500/30">
            <Building2 className="w-4 h-4" />
            Professional Journey
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">
            Work Experience
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            A journey through my professional growth and contributions in software development
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-400 via-emerald-400 to-slate-600 hidden md:block"></div>
          
          {/* Experience Cards */}
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={exp.id} className="relative group">
                {/* Timeline dot */}
                <div className="absolute left-6 w-4 h-4 bg-slate-800 border-4 border-teal-500 rounded-full shadow-lg hidden md:block transform group-hover:scale-125 transition-transform duration-300"></div>
                
                {/* Experience Card */}
                <div className="md:ml-16 bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-700 group-hover:border-teal-500/50 hover:bg-slate-800/70">
                  <div className="p-8">
                    {/* Header */}
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                          {exp.icon}
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-white group-hover:text-teal-400 transition-colors">
                            {exp.title}
                          </h3>
                          <div className="flex items-center gap-2 text-lg font-semibold text-slate-300 mt-1">
                            <Building2 className="w-4 h-4" />
                            {exp.company}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-3">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getTypeColor(exp.type)}`}>
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    {/* Meta Information */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-6">
                      <div className="flex items-center gap-2 text-slate-400">
                        <Calendar className="w-4 h-4" />
                        <span className="font-medium">{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-slate-300 leading-relaxed mb-6 text-lg">
                      {exp.description}
                    </p>

                    {/* Highlights */}
                    <div>
                      <h4 className="text-sm font-semibold text-teal-300 mb-3 uppercase tracking-wide">
                        Key Contributions
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.highlights.map((highlight, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-teal-500/20 to-emerald-500/20 text-teal-300 rounded-lg text-sm font-medium border border-teal-500/30 hover:border-teal-500/50 transition-colors hover:bg-teal-500/30"
                          >
                            <ChevronRight className="w-3 h-3" />
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Hover Effect Border */}
                  <div className="h-1 bg-gradient-to-r from-teal-500 via-emerald-500 to-green-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-16 bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-slate-700">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-400 mb-2">3+</div>
              <div className="text-slate-400 font-medium">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-400 mb-2">4</div>
              <div className="text-slate-400 font-medium">Companies</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">10+</div>
              <div className="text-slate-400 font-medium">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-400 mb-2">5</div>
              <div className="text-slate-400 font-medium">Technologies</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;