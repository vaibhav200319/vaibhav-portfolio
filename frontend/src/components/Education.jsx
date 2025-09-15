import React from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

const Education = () => {
  return (
    <section id="education" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 transition-colors duration-300">
            Education
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-900 to-blue-700 dark:from-blue-400 dark:to-blue-300 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-300">
            My academic background and educational achievements.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="group hover:shadow-xl transition-all duration-300 border-none shadow-lg bg-white dark:bg-gray-800">
            <CardContent className="p-8">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                <div className="mb-4 lg:mb-0">
                  <div className="flex items-center mb-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-blue-900 to-blue-700 dark:from-blue-600 dark:to-blue-500 text-white mr-4 transition-colors duration-300">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white transition-colors duration-300">
                        Bachelor of Technology (B.Tech)
                      </h3>
                      <p className="text-lg text-blue-900 dark:text-blue-400 font-semibold transition-colors duration-300">
                        Computer Science Engineering
                      </p>
                    </div>
                  </div>
                  
                  <div className="ml-16 space-y-2">
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 transition-colors duration-300">
                      SSVPS' B. S. Deore College of Engineering, Dhule
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 transition-colors duration-300">
                      Dr. Babasaheb Ambedkar Technological University (DBATU)
                    </p>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-gray-600 dark:text-gray-400 transition-colors duration-300">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        Dec 2021 - July 2025
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        Dhule, Maharashtra
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-center lg:text-right">
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300 px-4 py-2 text-lg font-semibold transition-colors duration-300">
                    CGPA: 7.00/10
                  </Badge>
                </div>
              </div>

              <div className="ml-16 space-y-4">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white transition-colors duration-300">
                  Key Subjects & Areas of Study:
                </h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-blue-900 dark:bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                      <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Data Structures & Algorithms</p>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-blue-900 dark:bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                      <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Object-Oriented Programming</p>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-blue-900 dark:bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                      <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Database Management Systems</p>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-blue-900 dark:bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                      <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Software Engineering</p>
                    </li>
                  </ul>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-blue-900 dark:bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                      <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Web Development</p>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-blue-900 dark:bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                      <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Computer Networks</p>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-blue-900 dark:bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                      <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Operating Systems</p>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-blue-900 dark:bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                      <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Mobile Application Development</p>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Education;