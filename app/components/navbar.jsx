"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-750 bg-white/10 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto max-w-7xl px-12">
        <div className="flex items-center justify-between h-16 md:h-17 py-4 md:py-6">

          {/* Logo + Nama */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/image/image.png"
              alt="Dominic Dinand"
              width={42}
              height={42}
              className="rounded-full border border-white/20 object-cover"
            />
            <span className="text-white text-xl md:text-2xl font-bold tracking-wide">
              DinandCode
            </span>
          </Link>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Menu Desktop */}
          <ul className="hidden md:flex items-center space-x-2">
            {[
              ["ABOUT", "#about"],
              ["EXPERIENCE", "#experience"],
              ["SKILLS", "#skills"],
              ["EDUCATION", "#education"],
              ["BLOGS", "#blogs"],
              ["PROJECTS", "#projects"],
            ].map(([label, href]) => (
              <li key={label}>
                <Link
                  href={`/${href}`}
                  className="px-4 py-2 text-sm text-white transition-all duration-300 hover:text-pink-500"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Menu Mobile */}
        <div
          className={`md:hidden transition-all duration-300 overflow-hidden ${
            open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="flex flex-col gap-2 py-4">
            {[
              ["ABOUT", "#about"],
              ["EXPERIENCE", "#experience"],
              ["SKILLS", "#skills"],
              ["EDUCATION", "#education"],
              ["BLOGS", "#blogs"],
              ["PROJECTS", "#projects"],
            ].map(([label, href]) => (
              <li key={label}>
                <Link
                  onClick={() => setOpen(false)}
                  href={`/${href}`}
                  className="block px-4 py-2 text-sm text-white rounded-lg hover:bg-white/10 hover:text-pink-500"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
