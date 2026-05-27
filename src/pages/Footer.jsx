export default function Footer() {
  return (
    <footer
      className="px-6 md:px-16 lg:px-24 xl:px-32 
      pt-16 w-full 
      bg-gradient-to-b from-[#020617] to-[#0F172A] 
      text-gray-400"
    >
      {/* TOP SECTION */}
      <div className="flex flex-col md:flex-row justify-between w-full gap-14 
      border-b border-white/10 pb-10">

        {/* LEFT */}
        <div className="md:max-w-sm">
          {/* LOGO SVG (UNCHANGED) */}
          <svg
            width="157"
            height="40"
            viewBox="0 0 157 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-white"
          >
            <path
              d="M47.904 28.28q-1.54 0-2.744-.644a5.1 5.1 0 0 1-1.904-1.82q-.672-1.148-.672-2.604v-3.864q0-1.456.7-2.604a4.9 4.9 0 0 1 1.904-1.792q1.204-.672 2.716-.672 1.82 0 3.276.952a6.44 6.44 0 0 1 2.324 2.52q.868 1.567.868 3.556 0 1.96-.868 3.556a6.5 6.5 0 0 1-2.324 2.492q-1.456.924-3.276.924"
              fill="#FFFFFF"
            />
          </svg>

          <p className="mt-6 text-sm leading-relaxed text-gray-400">
            Smart Garbage Monitoring System helps cities maintain cleanliness by 
            using IoT-enabled smart bins. Real-time waste level detection, automatic 
            alerts to garbage collection teams, and easy complaint management ensure 
            a cleaner and healthier environment for everyone.
          </p>
        </div>

        {/* RIGHT */}
        <div className="flex-1 flex flex-col sm:flex-row 
        items-start md:justify-end gap-16">

          {/* COMPANY */}
          <div>
            <h2 className="font-semibold text-white mb-6 tracking-tight">
              Smart System
            </h2>
            <ul className="text-sm space-y-3">
              <li>
                <a href="#home" className="hover:text-sky-400 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-sky-400 transition">
                  About Project
                </a>
              </li>
              <li>
                <a href="#target" className="hover:text-sky-400 transition">
                  Our Mission
                </a>
              </li>
              <li>
                <a href="/" className="hover:text-sky-400 transition">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h2 className="font-semibold text-white mb-6 tracking-tight">
              Contact & Support
            </h2>
            <div className="text-sm space-y-3">
              <p className="hover:text-emerald-400 transition">
                📞 +91-9876543210
              </p>
              <p className="hover:text-emerald-400 transition">
                📧 smartbinsupport@gmail.com
              </p>
              <p className="text-gray-500 text-xs">
                Report issues or get help anytime through our platform.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <p className="pt-6 text-center text-xs md:text-sm text-gray-500 pb-6">
        © 2026 Smart Garbage Monitoring System 🚮 | Built for Cleaner Cities & Better Future 🌱
      </p>
    </footer>
  );
}