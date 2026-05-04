import React from "react";
import wasteImg from "../assets/monitor.jpg";
import About from "./About";
import { useNavigate } from "react-router-dom"; // ✅ add

const Home = () => {

  const navigate = useNavigate(); // ✅ add

  return (
    <>
      {/* HOME SECTION */}
      <section
        id="home"
        className="min-h-[calc(100vh-72px)] flex items-center 
        bg-gradient-to-br from-[#020617] via-[#0F172A] to-[#020617]"
      >
        <div className="w-full px-6 md:px-16 lg:px-24 xl:px-32 
        flex flex-col-reverse md:flex-row items-center gap-16">

          {/* TEXT CONTENT */}
          <div className="md:w-1/2 text-center md:text-left font-sora">
            <h1 className="text-4xl md:text-5xl font-semibold leading-tight text-white">
              Smart Garbage Monitoring System 
            </h1>

            <p className="mt-6 text-lg text-gray-300 max-w-xl font-light leading-relaxed">
              "An intelligent solution for real-time waste monitoring and efficient city management"
            </p>

            <div className="mt-10 flex justify-center md:justify-start gap-4">
              
              {/* ✅ ONLY THIS BUTTON UPDATED */}
              <button
                onClick={() => navigate("/video")}
                className="rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 
                px-8 py-3 text-white font-medium shadow-lg 
                hover:scale-105 hover:shadow-emerald-500/40 transition"
              >
                Get Started
              </button>

              <a
                href="#about"
                className="rounded-full border border-sky-400 px-8 py-3 
                text-sky-400 hover:bg-sky-400 hover:text-black transition"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* IMAGE SECTION */}
          <div className="md:w-1/2 flex justify-center">
            <div className="group relative">

              <img
                src={wasteImg}
                alt="Waste Management"
                className="max-w-lg w-full rounded-3xl shadow-2xl 
                transition-all duration-700 ease-out
                group-hover:scale-105 
                group-hover:-rotate-1"
              />

              <div
                className="absolute inset-0 rounded-3xl 
                bg-gradient-to-r from-emerald-500/30 to-sky-500/30
                blur-3xl opacity-0 
                group-hover:opacity-100 transition duration-700 -z-10"
              />

              <div
                className="absolute inset-0 rounded-3xl 
                border border-white/10 
                group-hover:border-emerald-400/40 transition duration-700"
              />
            </div>
          </div>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <About />
    </>
  );
};

export default Home;