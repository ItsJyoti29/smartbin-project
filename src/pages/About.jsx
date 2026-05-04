import React from "react";
import aboutImg from "../assets/about.png";
import Target from "../pages/Target";

const About = () => {
  return (
    <>
      <section
        id="about"
        className="py-24 px-6 md:px-16 lg:px-24 
        bg-gradient-to-b from-[#020617] to-[#0F172A] 
        font-sora"
      >
        {/* HEADING */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-wide text-white">
            ABOUT US
          </h2>
          <span className="block w-20 h-1 bg-gradient-to-r from-emerald-400 to-sky-400 mx-auto mt-4"></span>
        </div>

        {/* CONTENT */}
        <div className="flex flex-col md:flex-row items-center gap-16">

          {/* IMAGE */}
          <div className="md:w-1/2 flex justify-center">
            <div className="group relative">
              <img
                src={aboutImg}
                alt="About Waste Management"
                className="max-w-md w-full rounded-2xl shadow-2xl 
                transition-all duration-500 
                group-hover:scale-105 
                group-hover:-rotate-1"
              />

              <div className="absolute inset-0 rounded-2xl 
              bg-gradient-to-r from-emerald-500/30 to-sky-500/30 
              opacity-0 group-hover:opacity-100 blur-2xl 
              transition duration-500 -z-10"></div>
            </div>
          </div>

          {/* TEXT */}
          <div className="md:w-1/2 text-gray-300 text-lg leading-relaxed font-light">
            <p className="mb-8">
              The Waste Management System is a web application designed to provide
              citizens with a digital platform to report waste-related issues to
              their respective municipalities.
            </p>

            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <span className="text-emerald-400">✔</span>
                Report garbage issues near your locality
              </li>
              <li className="flex items-center gap-3">
                <span className="text-emerald-400">✔</span>
                Track complaint status in real time
              </li>
              <li className="flex items-center gap-3">
                <span className="text-emerald-400">✔</span>
                Share ideas for recycling and waste reduction
              </li>
            </ul>
          </div>

        </div>
      </section>

      <Target />
    </>
  );
};

export default About;
