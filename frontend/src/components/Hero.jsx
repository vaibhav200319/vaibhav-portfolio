import React from "react";
import { Button } from "./ui/button";
import { Download, Mail } from "lucide-react";

const Hero = ({ scrollToSection }) => {
  const handleDownloadResume = () => {
    // Mock function - will be replaced with actual PDF download
    const link = document.createElement("a");
    link.href = "https://customer-assets.emergentagent.com/job_yelis-dev/artifacts/u0pe9v6d_Vaibhav-CV.pdf";
    link.download = "Vaibhav-Yelis-Resume.pdf";
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center pt-16 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight transition-colors duration-300">
                Hi, I'm{" "}
                <span className="bg-gradient-to-r from-blue-900 to-blue-700 dark:from-blue-400 dark:to-blue-300 bg-clip-text text-transparent">
                  Vaibhav Yelis
                </span>
              </h1>
              <h2 className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 font-medium transition-colors duration-300">
                Computer Science Graduate & Aspiring Full Stack Developer
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl transition-colors duration-300">
                I build impactful and responsive digital solutions using Java, React, and modern web technologies.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start">
              <Button
                onClick={handleDownloadResume}
                className="bg-blue-900 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white px-8 py-3 text-lg transition-all duration-200 hover:scale-105 hover:shadow-lg"
                size="lg"
              >
                <Download className="w-5 h-5 mr-2" />
                View Resume
              </Button>
              <Button
                onClick={() => scrollToSection("contact")}
                variant="outline"
                className="border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-gray-900 px-8 py-3 text-lg transition-all duration-200 hover:scale-105"
                size="lg"
              >
                <Mail className="w-5 h-5 mr-2" />
                Contact Me
              </Button>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-blue-700/20 dark:from-blue-400/20 dark:to-blue-300/20 rounded-full blur-3xl transform scale-110"></div>
              <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-8 border-white dark:border-gray-800 shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <img
                  src="https://customer-assets.emergentagent.com/job_d8d8a20e-53c4-40a3-b836-f87df440f9b4/artifacts/9ve61a12_vaibhav%20img.jpg"
                  alt="Vaibhav Yelis"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;