import React from "react";
import { Heart, Code, Coffee } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center">
          {/* Logo/Name */}
          <div className="mb-6">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent">
              Vaibhav Yelis
            </h3>
            <p className="text-gray-400 dark:text-gray-500 mt-2 transition-colors duration-300">
              Full Stack Developer & Problem Solver
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-8">
            <a
              href="https://linkedin.com/in/vaibhav-yelis-5b7796322"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 dark:text-gray-500 dark:hover:text-blue-300 transition-colors duration-200 hover:scale-110 transform"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a
              href="https://github.com/vaibhav200319"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 dark:text-gray-500 dark:hover:text-blue-300 transition-colors duration-200 hover:scale-110 transform"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a
              href="mailto:vaibhavyelis2003@gmail.com"
              className="text-gray-400 hover:text-blue-400 dark:text-gray-500 dark:hover:text-blue-300 transition-colors duration-200 hover:scale-110 transform"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h.905L12 11.64 21.459 3.82h.905c.904 0 1.636.733 1.636 1.637z"/>
              </svg>
            </a>
          </div>

          {/* Made with love section */}
          <div className="flex items-center justify-center space-x-2 text-gray-400 dark:text-gray-500 mb-6 transition-colors duration-300">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 animate-pulse" />
            <span>using</span>
            <Code className="w-4 h-4 text-blue-400" />
            <span>and</span>
            <Coffee className="w-4 h-4 text-yellow-600" />
          </div>

          {/* Divider */}
          <div className="border-t border-gray-800 dark:border-gray-700 pt-6 transition-colors duration-300">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-400 dark:text-gray-500 text-sm transition-colors duration-300">
                © {currentYear} Vaibhav Yelis. All Rights Reserved.
              </p>
              <div className="flex space-x-6 text-sm">
                <button 
                  onClick={() => document.getElementById('home').scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-white dark:text-gray-500 dark:hover:text-gray-300 transition-colors duration-200"
                >
                  Back to Top
                </button>
                <a
                  href="https://customer-assets.emergentagent.com/job_yelis-dev/artifacts/u0pe9v6d_Vaibhav-CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white dark:text-gray-500 dark:hover:text-gray-300 transition-colors duration-200"
                >
                  Download Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;