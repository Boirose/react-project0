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
      className="min-h-screen pl-24 flex flex-col justify-center items-center text-center
                 bg-gradient-to-br from-black via-gray-950 to-gray-900 text-white px-6"
    >
      <h1 className="text-4xl md:text-6xl font-bold leading-tight">
        Hi, I’m <span className="text-blue-500">Boirose</span> 🚀
      </h1>

      <p className="mt-4 max-w-2xl text-gray-300 text-base md:text-lg">
        From Terraform to Kubernetes — I design, automate, and secure cloud infrastructure.
      </p>

      <div className="mt-8 flex gap-4">
        <a
          href="#projects"
          className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-full font-medium transition"
        >
          View My Work
        </a>

        <a
          href="#contact"
          className="border border-gray-600 hover:border-gray-400 px-6 py-3 rounded-full font-medium transition"
        >
          Contact Me
        </a>
      </div>
    </section>
  )
}

export default Hero






