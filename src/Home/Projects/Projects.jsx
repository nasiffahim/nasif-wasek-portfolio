import React, { useState, useEffect } from "react";
import {
  ExternalLink,
  Github,
  ArrowRight,
  Code,
  Zap,
  Target,
  Lightbulb,
  ChevronLeft,
  ChevronRight,
  Globe,
  Database,
  Server,
  Palette,
} from "lucide-react";

// Tech stack icons mapping
const getTechIcon = (tech) => {
  const icons = {
    "Next.js": <Code className="w-4 h-4" />,
    React: <Code className="w-4 h-4" />,
    "Express.js": <Server className="w-4 h-4" />,
    Express: <Server className="w-4 h-4" />,
    MongoDB: <Database className="w-4 h-4" />,
    Bootstrap: <Palette className="w-4 h-4" />,
    Tailwind: <Palette className="w-4 h-4" />,
    Stripe: <Globe className="w-4 h-4" />,
    "Spring Boot": <Server className="w-4 h-4" />,
    Oracle: <Database className="w-4 h-4" />,
    "Material UI": <Palette className="w-4 h-4" />,
    PHP: <Code className="w-4 h-4" />,
    WordPress: <Globe className="w-4 h-4" />,
    SSLCommerz: <Globe className="w-4 h-4" />,
    "Daisy UI": <Palette className="w-4 h-4" />,
  };
  return icons[tech] || <Code className="w-4 h-4" />;
};

// Simple Project Card Component
const ProjectCard = ({ project, onViewMore }) => {
  return (
    <div className="group relative bg-gradient-to-br from-slate-800/50 via-slate-700/30 to-teal-900/20 backdrop-blur-sm border border-slate-600/30 rounded-xl overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/10 flex-shrink-0 w-67">
      {/* Project Image */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-slate-800 to-slate-700">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent z-10" />
        <div className="w-full h-full bg-slate-700 flex items-center justify-center">
          <img src={project.image} className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Project Content */}
      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-teal-400 transition-colors duration-300">
            {project.name}
          </h3>
        </div>

        {/* View Details Button */}
        <div className="pt-4">
          <button
            onClick={() => onViewMore(project)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-500 hover:to-teal-400 text-white text-sm font-medium rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/25"
          >
            View Details
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

// Project Details Component
const ProjectDetails = ({ project, onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-slate-800/50 hover:bg-slate-700/50 border border-slate-600/30 rounded-lg text-slate-300 hover:text-white transition-all duration-300"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Projects
        </button>

        {/* Project Header */}
        <div className="bg-gradient-to-br from-slate-800/50 via-slate-700/30 to-teal-900/20 backdrop-blur-sm border border-slate-600/30 rounded-xl p-8 mb-8">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Project Info */}
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                {project.name}
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-500 hover:to-teal-400 text-white font-medium rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/25"
                >
                  <Globe className="w-5 h-5" />
                  View Live Project
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={project.githubClient}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600/30 text-slate-300 hover:text-white font-medium rounded-lg transition-all duration-300"
                >
                  <Github className="w-5 h-5" />
                  View Source Code
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Project Image */}
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-700 rounded-xl overflow-hidden border border-slate-600/30">
                <div className="w-full h-full flex items-center justify-center">
                  <img
                    src={project.image}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Tech Stack */}
          <div className="bg-gradient-to-br from-slate-800/50 via-slate-700/30 to-teal-900/20 backdrop-blur-sm border border-slate-600/30 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <Zap className="w-6 h-6 text-teal-400" />
              <h2 className="text-2xl font-bold text-white">
                Technology Stack
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {project.techStack.map((tech, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 bg-slate-800/30 border border-slate-600/20 rounded-lg"
                >
                  <div className="text-teal-400">{getTechIcon(tech)}</div>
                  <span className="text-slate-300 font-medium">{tech}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Challenges */}
          <div className="bg-gradient-to-br from-slate-800/50 via-slate-700/30 to-teal-900/20 backdrop-blur-sm border border-slate-600/30 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <Target className="w-6 h-6 text-orange-400" />
              <h2 className="text-2xl font-bold text-white">
                Challenges Faced
              </h2>
            </div>
            <div className="space-y-4">
              {project.challengesFaced.map((challenge, index) => (
                <div key={index} className="flex gap-3">
                  <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-slate-300 leading-relaxed">{challenge}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Future Plans */}
          <div className="lg:col-span-2 bg-gradient-to-br from-slate-800/50 via-slate-700/30 to-teal-900/20 backdrop-blur-sm border border-slate-600/30 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <Lightbulb className="w-6 h-6 text-yellow-400" />
              <h2 className="text-2xl font-bold text-white">
                Future Improvements & Plans
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.futurePlans.map((plan, index) => (
                <div
                  key={index}
                  className="p-4 bg-slate-800/30 border border-slate-600/20 rounded-lg"
                >
                  <div className="flex gap-3">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0" />
                    <p className="text-slate-300 leading-relaxed">{plan}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Projects Section Component
const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch projects from JSON file
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch("/projects.json");
        const data = await response.json();
        setProjects(data.projects);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const handleViewMore = (project) => {
    setSelectedProject(project);
  };

  const handleBack = () => {
    setSelectedProject(null);
  };

  if (loading) {
    return (
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-400 mx-auto"></div>
            <p className="text-slate-300 mt-4">Loading projects...</p>
          </div>
        </div>
      </section>
    );
  }

  if (selectedProject) {
    return <ProjectDetails project={selectedProject} onBack={handleBack} />;
  }

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-teal-600">
              Projects
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Explore my portfolio of full-stack web applications, showcasing
            modern technologies and innovative solutions to real-world problems.
          </p>
        </div>

        {/* Projects Container */}
        <div className="flex gap-8 justify-center flex-wrap">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              project={project}
              onViewMore={handleViewMore}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;