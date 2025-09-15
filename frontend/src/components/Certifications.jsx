import React from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Award, MapPin, Building } from "lucide-react";

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 transition-colors duration-300">
            Certifications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-900 to-blue-700 dark:from-blue-400 dark:to-blue-300 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-300">
            Professional certifications that validate my technical expertise and commitment to continuous learning.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="group hover:shadow-xl transition-all duration-300 border-none shadow-lg bg-white dark:bg-gray-700">
            <CardContent className="p-8">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                <div className="mb-4 lg:mb-0">
                  <div className="flex items-center mb-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 text-white mr-4">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white transition-colors duration-300">
                        Full Stack Java Development
                      </h3>
                      <p className="text-lg text-orange-600 dark:text-orange-400 font-semibold transition-colors duration-300">
                        Professional Certification Program
                      </p>
                    </div>
                  </div>
                  
                  <div className="ml-16 space-y-2">
                    <div className="flex items-center text-gray-800 dark:text-gray-200 transition-colors duration-300">
                      <Building className="w-5 h-5 mr-2" />
                      <span className="font-semibold">QSpiders</span>
                    </div>
                    <div className="flex items-center text-gray-600 dark:text-gray-400 transition-colors duration-300">
                      <MapPin className="w-4 h-4 mr-2" />
                      Wakad, Pune
                    </div>
                  </div>
                </div>
                
                <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300 px-4 py-2 text-lg font-semibold transition-colors duration-300">
                  Certified
                </Badge>
              </div>

              <div className="ml-16 space-y-4">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white transition-colors duration-300">
                  Certification Highlights:
                </h4>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-semibold text-gray-800 dark:text-gray-200 mb-2 transition-colors duration-300">Core Technologies Covered:</h5>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-orange-500 dark:bg-orange-400 rounded-full mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                        <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Core Java & Advanced Java</p>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-orange-500 dark:bg-orange-400 rounded-full mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                        <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Object-Oriented Programming</p>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-orange-500 dark:bg-orange-400 rounded-full mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                        <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Database Integration (SQL)</p>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-orange-500 dark:bg-orange-400 rounded-full mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                        <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Web Development Frameworks</p>
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <h5 className="font-semibold text-gray-800 dark:text-gray-200 mb-2 transition-colors duration-300">Skills Developed:</h5>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-orange-500 dark:bg-orange-400 rounded-full mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                        <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Full Stack Development</p>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-orange-500 dark:bg-orange-400 rounded-full mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                        <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">RESTful API Development</p>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-orange-500 dark:bg-orange-400 rounded-full mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                        <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Database Design & Management</p>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-orange-500 dark:bg-orange-400 rounded-full mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                        <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Project Development & Deployment</p>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-orange-50 dark:bg-orange-900/10 rounded-lg border-l-4 border-orange-500 dark:border-orange-400 transition-colors duration-300">
                  <p className="text-gray-700 dark:text-gray-300 italic transition-colors duration-300">
                    "This comprehensive certification program equipped me with the skills to build end-to-end web applications 
                    using Java technologies, strengthening my foundation in full stack development."
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Certifications;