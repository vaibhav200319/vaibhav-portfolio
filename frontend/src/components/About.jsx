import React from "react";
import { Card, CardContent } from "./ui/card";

const About = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 transition-colors duration-300">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-900 to-blue-700 dark:from-blue-400 dark:to-blue-300 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content - Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 to-blue-700/10 dark:from-blue-400/10 dark:to-blue-300/10 rounded-2xl blur-2xl transform scale-110"></div>
              <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <img
                  src="https://customer-assets.emergentagent.com/job_d8d8a20e-53c4-40a3-b836-f87df440f9b4/artifacts/9ve61a12_vaibhav%20img.jpg"
                  alt="Vaibhav Yelis"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Content - Text */}
          <div className="space-y-6">
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white dark:bg-gray-800">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 transition-colors duration-300">
                  My Journey
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed transition-colors duration-300">
                  I'm Vaibhav, a Computer Science graduate skilled in Java, React, HTML5, CSS3, JavaScript, and SQL. 
                  I enjoy solving problems, working with teams, and learning new things. I'm seeking a Full Stack 
                  Developer role to build useful and impactful projects.
                </p>
              </CardContent>
            </Card>

            <div className="grid sm:grid-cols-2 gap-6">
              <Card className="border-l-4 border-l-blue-900 dark:border-l-blue-400 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white dark:bg-gray-800">
                <CardContent className="p-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 transition-colors duration-300">
                    Problem Solver
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
                    I love tackling complex challenges and finding elegant solutions through code.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-blue-700 dark:border-l-blue-300 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white dark:bg-gray-800">
                <CardContent className="p-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 transition-colors duration-300">
                    Team Player
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
                    I thrive in collaborative environments and enjoy working with diverse teams.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;