import React from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { MapPin, Calendar, Building } from "lucide-react";

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 transition-colors duration-300">
            Work Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-900 to-blue-700 dark:from-blue-400 dark:to-blue-300 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-300">
            My professional journey and contributions to impactful projects.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="group hover:shadow-xl transition-all duration-300 border-none shadow-lg bg-white dark:bg-gray-800">
            <CardContent className="p-8">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                <div className="mb-4 lg:mb-0">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 transition-colors duration-300">
                    Frontend Developer Intern
                  </h3>
                  <div className="flex items-center text-blue-900 dark:text-blue-400 font-semibold mb-2 transition-colors duration-300">
                    <Building className="w-5 h-5 mr-2" />
                    OrbitAvanya Tech, Mumbai
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-gray-600 dark:text-gray-400 transition-colors duration-300">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      Jan 2025 - Present
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      Remote
                    </div>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300 px-4 py-2 text-sm transition-colors duration-300">
                  Current Position
                </Badge>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white transition-colors duration-300">
                  Key Responsibilities & Achievements:
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-900 dark:bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
                      Working on the company website using React.js, implementing modern web development practices
                    </p>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-900 dark:bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
                      Implementing new features and improving existing functionality to enhance user experience
                    </p>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-900 dark:bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
                      Applying responsive design principles for better UX across all devices
                    </p>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-900 dark:bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
                      Collaborating with the development team for smooth deployment and project delivery
                    </p>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-700 transition-colors duration-300">
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 transition-colors duration-300">
                  Technologies Used:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {["React.js", "JavaScript", "HTML5", "CSS3", "Responsive Design"].map((tech, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="border-blue-200 text-blue-900 hover:bg-blue-50 dark:border-blue-600 dark:text-blue-300 dark:hover:bg-blue-900/20 transition-colors duration-200"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;