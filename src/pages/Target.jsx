import React from "react";
import WhyChoose from "../pages/WhyChoose";

const Target = () => {
  return (
    <>
      <section
        id="target"
        className="py-28 px-6 md:px-16 lg:px-24 
        bg-gradient-to-b from-[#020617] to-[#0F172A] 
        text-white font-sora"
      >
        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-semibold tracking-wide text-center mb-4">
          Target Markets
        </h2>

        <p className="text-gray-400 text-center max-w-3xl mx-auto mb-20 
        font-light leading-relaxed">
          We focus on high-impact B2B and B2G sectors where AI-powered waste
          management drives measurable operational and sustainability value.
        </p>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* CARD 1 */}
          <div className="group relative rounded-2xl border border-white/10 
          bg-white/5 backdrop-blur-xl p-8 
          transition-all duration-500 
          hover:-translate-y-4 hover:shadow-2xl">

            <div className="absolute inset-0 rounded-2xl 
            bg-gradient-to-r from-emerald-500/20 to-sky-500/20 
            opacity-0 group-hover:opacity-100 blur-xl transition duration-500"></div>

            <div className="relative">
              <div className="w-16 h-16 mb-6 rounded-xl bg-emerald-500/20 
              flex items-center justify-center text-3xl 
              group-hover:scale-110 transition">
                🏛️
              </div>

              <h3 className="text-xl font-medium tracking-wide mb-2">
                Municipal Corporations
              </h3>

              <p className="text-gray-400 text-sm font-light leading-relaxed">
                City-wide waste management infrastructure
              </p>

              <div className="h-1 w-0 bg-emerald-400 rounded-full mt-6 
              group-hover:w-full transition-all duration-500"></div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="group relative rounded-2xl border border-white/10 
          bg-white/5 backdrop-blur-xl p-8 
          transition-all duration-500 
          hover:-translate-y-4 hover:shadow-2xl">

            <div className="absolute inset-0 rounded-2xl 
            bg-gradient-to-r from-sky-500/20 to-blue-500/20 
            opacity-0 group-hover:opacity-100 blur-xl transition duration-500"></div>

            <div className="relative">
              <div className="w-16 h-16 mb-6 rounded-xl bg-blue-500/20 
              flex items-center justify-center text-3xl 
              group-hover:scale-110 transition">
                🏙️
              </div>

              <h3 className="text-xl font-medium tracking-wide mb-2">
                Smart Cities
              </h3>

              <p className="text-gray-400 text-sm font-light leading-relaxed">
                IoT-enabled urban sustainability projects
              </p>

              <div className="h-1 w-0 bg-blue-400 rounded-full mt-6 
              group-hover:w-full transition-all duration-500"></div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="group relative rounded-2xl border border-white/10 
          bg-white/5 backdrop-blur-xl p-8 
          transition-all duration-500 
          hover:-translate-y-4 hover:shadow-2xl">

            <div className="absolute inset-0 rounded-2xl 
            bg-gradient-to-r from-purple-500/20 to-fuchsia-500/20 
            opacity-0 group-hover:opacity-100 blur-xl transition duration-500"></div>

            <div className="relative">
              <div className="w-16 h-16 mb-6 rounded-xl bg-purple-500/20 
              flex items-center justify-center text-3xl 
              group-hover:scale-110 transition">
                🏭
              </div>

              <h3 className="text-xl font-medium tracking-wide mb-2">
                Recycling Industries
              </h3>

              <p className="text-gray-400 text-sm font-light leading-relaxed">
                Material recovery and processing facilities
              </p>

              <div className="h-1 w-0 bg-purple-400 rounded-full mt-6 
              group-hover:w-full transition-all duration-500"></div>
            </div>
          </div>

          {/* CARD 4 */}
          <div className="group relative rounded-2xl border border-white/10 
          bg-white/5 backdrop-blur-xl p-8 
          transition-all duration-500 
          hover:-translate-y-4 hover:shadow-2xl">

            <div className="absolute inset-0 rounded-2xl 
            bg-gradient-to-r from-emerald-500/20 to-teal-500/20 
            opacity-0 group-hover:opacity-100 blur-xl transition duration-500"></div>

            <div className="relative">
              <div className="w-16 h-16 mb-6 rounded-xl bg-emerald-500/20 
              flex items-center justify-center text-3xl 
              group-hover:scale-110 transition">
                ✈️
              </div>

              <h3 className="text-xl font-medium tracking-wide mb-2">
                Airports
              </h3>

              <p className="text-gray-400 text-sm font-light leading-relaxed">
                High-traffic international terminals
              </p>

              <div className="h-1 w-0 bg-emerald-400 rounded-full mt-6 
              group-hover:w-full transition-all duration-500"></div>
            </div>
          </div>

        </div>
      </section>

      <WhyChoose />
    </>
  );
};

export default Target;
