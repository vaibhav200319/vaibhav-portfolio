import React from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "CryptoVerse Market",
      description: "A comprehensive cryptocurrency dashboard built with React and Vite, featuring real-time market data, interactive charts, and responsive design for tracking digital currencies.",
      image: "https://customer-assets.emergentagent.com/job_yelis-dev/artifacts/t4tavz61_image.png",
      technologies: ["React", "Vite", "CSS3", "REST API"],
      liveDemo: "https://cryptoverma.netlify.app/",
      github: "https://github.com/vaibhav200319/Crypto.git",
      highlights: [
        "Real-time cryptocurrency data integration",
        "Interactive and responsive user interface",
        "Modern React development with Vite"
      ]
    },
    {
      title: "Responsive Coffee Shop Website",
      description: "A fully responsive coffee shop website showcasing modern web design principles with smooth animations, attractive layouts, and optimized user experience across all devices.",
      image: "https://customer-assets.emergentagent.com/job_yelis-dev/artifacts/r20j7crp_image.png",
      technologies: ["HTML", "CSS", "JavaScript"],
      liveDemo: "https://magical-frangollo-fc8f9b.netlify.app",
      github: "https://github.com/vaibhav200319/Responsive-Coffee-website.git",
      highlights: [
        "Fully responsive design across all devices",
        "Smooth animations and interactive elements",
        "Modern UI/UX design principles"
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 transition-colors duration-300">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-900 to-blue-700 dark:from-blue-400 dark:to-blue-300 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-300">
            Here are some of my recent projects that showcase my skills in web development and problem-solving.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-none shadow-lg overflow-hidden bg-white dark:bg-gray-700"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed transition-colors duration-300">
                  {project.description}
                </p>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 transition-colors duration-300">Key Features:</h4>
                  <ul className="space-y-1">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-600 dark:text-gray-300 transition-colors duration-300">
                        <div className="w-1.5 h-1.5 bg-blue-900 dark:bg-blue-400 rounded-full mt-1.5 mr-2 flex-shrink-0 transition-colors duration-300"></div>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 transition-colors duration-300">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="bg-blue-50 text-blue-900 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-300 dark:hover:bg-blue-900/30 transition-colors duration-200"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    onClick={() => window.open(project.liveDemo, "_blank")}
                    className="bg-blue-900 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white transition-all duration-200 hover:scale-105 flex-1"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </Button>
                  <Button
                    onClick={() => window.open(project.github, "_blank")}
                    variant="outline"
                    className="border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-gray-900 transition-all duration-200 hover:scale-105 flex-1"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Source Code
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;