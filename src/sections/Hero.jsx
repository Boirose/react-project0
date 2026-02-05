// src/sections/Hero.jsx
//import React from "react";

/*function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center bg-gray-950 text-white px-4">
      <h1 className="text-5xl md:text-6xl font-bold mb-4">
        Hi, I’m <span className="text-blue-400">Boirose Iroegbu</span>
      </h1>
    
      <p className="max-w-2xl text-gray-400 text-lg mb-8">
        I design and build cloud-powered, scalable applications using AWS and modern frontend frameworks.
      </p>
      <a
        href="#projects"
        className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full text-lg transition"
      >
        View My Work
      </a>
    </section>
  );
}

export default Hero;*/

import React from "react";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-950 to-gray-900 text-white px-6"
    >
      <div className="w-full max-w-4xl text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          Hi, I’m <span className="text-blue-500">Boirose</span>
        </h1>

        <p className="mt-6 text-lg md:text-2xl font-semibold text-gray-200">
          From Terraform to Kubernetes — I design, automate, and secure the cloud.
        </p>

        <div className="mt-10 flex items-center justify-center gap-4 flex-wrap">
          <a
            href="/resume.pdf"
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Download Resume
          </a>
        </div>

        <div className="mt-8 flex items-center justify-center gap-5 text-gray-200">
          <a href="https://github.com/" target="_blank" className="hover:text-white transition">
            GitHub
          </a>
          <a href="https://linkedin.com/" target="_blank" className="hover:text-white transition">
            LinkedIn
          </a>
          <a href="mailto:youremail@example.com" className="hover:text-white transition">
            Email
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero







