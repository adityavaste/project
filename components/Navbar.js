"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Scroll effect for background change
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) setScrolled(true);
      else setScrolled(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-blue-200 shadow-lg backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-extrabold text-black tracking-wide hover:opacity-80 transition"
        >
          DeployHub
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-black font-semibold text-lg">
          <li>
            <Link href="/login" className="hover:text-white transition">
              Login
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-white transition">
              Contact Us
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-white transition">
              About Us
            </Link>
          </li>
        </ul>

        {/* Mobile Hamburger Icon */}
        <button
          className="md:hidden flex flex-col space-y-1 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={`block h-1 w-6 bg-black rounded transition-all ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          ></span>
          <span
            className={`block h-1 w-6 bg-black rounded transition-all ${
              menuOpen ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`block h-1 w-6 bg-black rounded transition-all ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          ></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-blue-100 overflow-hidden transition-all duration-500 ${
          menuOpen ? "max-h-60" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col px-6 py-4 space-y-4 text-lg font-semibold text-black">
          <li>
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="hover:text-white transition"
            >
              Login
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="hover:text-white transition"
            >
              Contact Us
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="hover:text-white transition"
            >
              About Us
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
