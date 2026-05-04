import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png"; // ✅ logo import (ONLY new line)

const Navbar = () => {
  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About us", id: "about" },
    { name: "Target", id: "target" },
    { name: "Why Choose Smart Bins", id: "why" },
  ];

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300
      ${
        isScrolled
          ? "bg-[#0F172A]/90 backdrop-blur-md shadow-lg py-3"
          : "bg-[#0F172A] py-4"
      }`}
    >
      <div className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32">

        {/* LOGO (text replaced with image ONLY) */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center cursor-pointer"
        >
          <img
            src={logo}
            alt="Smart Bins Logo"
            className="h-10 w-auto object-contain"
          />
        </div>

        {/* NAV LINKS */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <button
              key={i}
              onClick={() => scrollToSection(link.id)}
              className="group relative text-sm font-medium text-gray-300 hover:text-white transition"
            >
              {link.name}
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-sky-400 transition-all duration-300 group-hover:w-full"></span>
            </button>
          ))}
        </div>

        {/* LOGIN BUTTON */}
        <div className="hidden md:block">
          <button
            onClick={() => navigate("/login")}
            className="rounded-full bg-gradient-to-r from-emerald-500 to-sky-500
            px-6 py-2 text-sm font-medium text-white shadow-lg
            hover:scale-105 transition"
          >
            Login
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
