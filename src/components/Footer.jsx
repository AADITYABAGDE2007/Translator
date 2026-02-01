import React from "react";

export default function Footer() {
    return (
        <footer className="bg-gradient-to-r from-indigo-700 to-blue-600 text-white">
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center">

                {/* Left side - Brand */}
                <div className="text-lg font-semibold mb-4 md:mb-0">
                    © {new Date().getFullYear()} My Translator App
                </div>

                {/* Center - Links */}
                <div className="flex space-x-6 mb-4 md:mb-0">
                    <a
                        href="#about"
                        className="hover:text-yellow-300 transition-colors duration-300"
                    >
                    <i class="fa-solid fa-user"></i> About
                    </a>
                    <a
                        href="#contact"
                        className="hover:text-yellow-300 transition-colors duration-300"
                    >
                       <i class="fa-solid fa-circle-user"></i> Contact
                    </a>
                    <a
                        href="#privacy"
                        className="hover:text-yellow-300 transition-colors duration-300"
                    >
                        <i class="fa-solid fa-user-lock"></i> Privacy
                    </a>
                </div>

                {/* Right side - Simple text links */}
                <div className="flex space-x-4 text-sm">
                    <a
                        href="https://facebook.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-yellow-300 transition-colors duration-300"
                    >
                        <i class="fa-brands fa-facebook"></i> Facebook
                    </a>
                    <a
                        href="https://twitter.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-yellow-300 transition-colors duration-300"
                    >
                        <i class="fa-brands fa-x-twitter"></i> Twitter
                    </a>
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-yellow-300 transition-colors duration-300"
                    >
                       <i class="fa-brands fa-github"></i> GitHub
                    </a>
                </div>
            </div>
        </footer>
    );
}