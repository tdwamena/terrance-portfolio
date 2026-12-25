"use client";

import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <nav
      aria-label="Main navigation"
      className="fixed top-0 left-0 z-50 w-full border-b border-gray-800 bg-black px-6 py-4 text-white"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          closeMenu();
        }
      }}
    >
      <div className="flex flex-wrap items-center justify-between">
        <a
          href="/"
          onClick={closeMenu}
          className="text-2xl font-bold text-orange-500"
        >
          TD.
        </a>

        <button
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          aria-expanded={isOpen}
          aria-controls="navigation-links"
          className="rounded border border-gray-700 px-3 py-2 text-sm hover:text-orange-500 md:hidden"
        >
          {isOpen ? "Close" : "Menu"}
        </button>

        <div
          id="navigation-links"
          className={`${
            isOpen ? "flex" : "hidden"
          } mt-4 w-full flex-col gap-2 border-t border-gray-800 pt-4 text-sm md:mt-0 md:flex md:w-auto md:flex-row md:items-center md:gap-6 md:border-0 md:pt-0`}
        >
          <a
            href="/"
            onClick={closeMenu}
            className="py-2 hover:text-orange-500"
          >
            Home
          </a>

          <a
            href="#about"
            onClick={closeMenu}
            className="py-2 hover:text-orange-500"
          >
            About
          </a>

          <a
            href="#experience"
            onClick={closeMenu}
            className="py-2 hover:text-orange-500"
          >
            Experience
          </a>

          <a
            href="#projects"
            onClick={closeMenu}
            className="py-2 hover:text-orange-500"
          >
            Projects
          </a>

          <a
            href="#skills"
            onClick={closeMenu}
            className="py-2 hover:text-orange-500"
          >
            Skills
          </a>

          <a
            href="#contact"
            onClick={closeMenu}
            className="py-2 hover:text-orange-500"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}