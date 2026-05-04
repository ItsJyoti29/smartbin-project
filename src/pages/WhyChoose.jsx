import React from "react";

const WhyChoose = () => {
  return (
    <section
      id="why"
      className="py-28 px-6 md:px-16 lg:px-24 
      bg-gradient-to-b from-[#020617] to-[#0F172A] text-white"
    >
      {/* HEADING */}
      <h1 className="text-center text-4xl md:text-5xl 
      font-semibold tracking-tight mb-4">
        Why Choose Smart Bins
      </h1>

      <p className="text-center text-gray-400 max-w-4xl mx-auto 
      text-base md:text-lg leading-relaxed mb-20">
        A differentiated architecture combining AI, IoT, analytics, and hardware
        automation to deliver measurable sustainability outcomes.
      </p>

      {/* CARDS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* CARD 1 */}
        <div className="group relative rounded-2xl border border-white/10 
        bg-white/5 backdrop-blur-xl p-8 
        transition-all duration-500 
        hover:-translate-y-4 hover:shadow-2xl">

          <div className="absolute inset-0 rounded-2xl 
          bg-gradient-to-r from-emerald-500/25 to-green-500/25 
          opacity-0 group-hover:opacity-100 blur-xl transition duration-500"></div>

          <div className="relative">
            <div className="flex justify-between items-start mb-6">
              <div className="w-14 h-14 rounded-xl bg-emerald-500/20 
              flex items-center justify-center text-2xl 
              group-hover:scale-110 transition">
                🤖
              </div>
              <span className="text-emerald-400 font-medium">99%</span>
            </div>

            <h3 className="text-xl font-semibold tracking-tight mb-3">
              AI-Powered Source Segregation
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed">
              Waste classification at the point of generation ensures
              contamination-free streams, maximizing recyclability and material
              value.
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
          bg-gradient-to-r from-sky-500/25 to-blue-500/25 
          opacity-0 group-hover:opacity-100 blur-xl transition duration-500"></div>

          <div className="relative">
            <div className="flex justify-between items-start mb-6">
              <div className="w-14 h-14 rounded-xl bg-blue-500/20 
              flex items-center justify-center text-2xl 
              group-hover:scale-110 transition">
                👁️
              </div>
              <span className="text-blue-400 font-medium">&lt;1s</span>
            </div>

            <h3 className="text-xl font-semibold tracking-tight mb-3">
              Real-Time Contamination Prevention
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed">
              Camera-driven AI continuously monitors disposal accuracy and provides
              instant guidance to prevent contamination.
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
          bg-gradient-to-r from-orange-500/25 to-amber-500/25 
          opacity-0 group-hover:opacity-100 blur-xl transition duration-500"></div>

          <div className="relative">
            <div className="flex justify-between items-start mb-6">
              <div className="w-14 h-14 rounded-xl bg-orange-500/20 
              flex items-center justify-center text-2xl 
              group-hover:scale-110 transition">
                🧩
              </div>
              <span className="text-orange-400 font-medium">360°</span>
            </div>

            <h3 className="text-xl font-semibold tracking-tight mb-3">
              Integrated Hardware & Cloud Ecosystem
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed">
              Seamless integration of smart hardware, cloud platform, mobile apps,
              and analytics creating a unified waste management solution.
            </p>

            <div className="h-1 w-0 bg-orange-400 rounded-full mt-6 
            group-hover:w-full transition-all duration-500"></div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChoose;
