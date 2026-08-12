"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Mail, Menu, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Me", href: "/about" },
];

const projectLinks = [
  {
    label: "STM32 OneWire Driver (DS18B20)",
    href: "/projects/stm32-onewire-driver",
  },
  {
    label: "STM32 FreeRTOS Project",
    href: "/projects/stm32-freertos-project",
  },
  {
    label: "Intelligent Battery Optimization System",
    href: "/projects/intelligent-battery-optimization-system",
  },
  {
    label: "Automatic Changeover System",
    href: "/projects/automatic-changeover-system",
  },
];

/* Everything you want the portfolio search to find */
const searchItems = [
  // Pages
  {
    title: "Home",
    description: "Portfolio homepage",
    href: "/",
  },
  {
    title: "About Me",
    description: "About Emmanuel and professional profile",
    href: "/about",
  },
  {
    title: "Education",
    description: "MSc/MAS Mechatronics Engineering and BSc Electrical Engineering",
    href: "/education",
  },
  {
    title: "Experience",
    description: "KOKO Networks and Spin-Knit work experience",
    href: "/experience",
  },

  // Projects
  ...projectLinks.map((project) => ({
    title: project.label,
    description: "Embedded systems and engineering project",
    href: project.href,
  })),

  // Skills
  {
    title: "Embedded C",
    description: "Programming and bare-metal embedded development",
    href: "/about",
  },
  {
    title: "FreeRTOS",
    description: "Real-time embedded systems and multitasking",
    href: "/projects/stm32-freertos-project",
  },
  {
    title: "STM32",
    description: "STM32 microcontrollers and firmware development",
    href: "/projects/stm32-onewire-driver",
  },
  {
    title: "OneWire",
    description: "OneWire driver development using Embedded C",
    href: "/projects/stm32-onewire-driver",
  },
  {
    title: "DS18B20",
    description: "Temperature sensor and OneWire communication",
    href: "/projects/stm32-onewire-driver",
  },
  {
    title: "GSM",
    description: "GSM communication and embedded systems",
    href: "/projects/automatic-changeover-system",
  },
  {
    title: "Industrial IoT",
    description: "Industrial IoT, sensors and actuators",
    href: "/experience",
  },
  {
    title: "Robotics",
    description: "Robotics and embedded systems",
    href: "/about",
  },
  {
    title: "Python",
    description: "Programming language",
    href: "/about",
  },
  {
    title: "PLC",
    description: "PLC programming and industrial automation",
    href: "/experience",
  },
  {
    title: "KOKO Networks",
    description: "Maintenance Engineer experience",
    href: "/experience",
  },
  {
    title: "Spin-Knit",
    description: "Electrical Maintenance Engineer experience",
    href: "/experience",
  },
];

export default function Navbar() {
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  /* Filter search results */
  const searchResults =
    searchQuery.trim() === ""
      ? []
      : searchItems.filter((item) => {
          const query = searchQuery.toLowerCase();

          return (
            item.title.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query)
          );
        });

  return (
    <header className="border-b border-gray-200 bg-white">
      {/* Navbar */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-semibold text-blue-600"
        >
          Emmanuel&apos;s Portfolio
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex items-center rounded-md border border-gray-200 bg-white p-2 text-gray-600 hover:border-gray-300 hover:text-blue-600 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={
            mobileOpen ? "Close navigation" : "Open navigation"
          }
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-gray-700 hover:text-blue-600"
            >
              {link.label}
            </Link>
          ))}

          {/* Projects dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setProjectsOpen(true)}
            onMouseLeave={() => setProjectsOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 text-gray-700 hover:text-blue-600"
            >
              Projects
            </button>

            {projectsOpen && (
              <div className="absolute left-0 top-full z-50 w-72 rounded-md border border-gray-200 bg-white py-2 shadow-lg">
                {projectLinks.map((project) => (
                  <Link
                    key={project.href}
                    href={project.href}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                  >
                    {project.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/education"
            className="text-gray-700 hover:text-blue-600"
          >
            Education
          </Link>

          <Link
            href="/experience"
            className="text-gray-700 hover:text-blue-600"
          >
            Experience
          </Link>
        </div>

        {/* Right icons */}
        <div className="hidden items-center gap-4 md:flex">
          {/* Search */}
          <button
            type="button"
            aria-label="Search"
            onClick={() => {
              setSearchOpen(!searchOpen);

              if (searchOpen) {
                setSearchQuery("");
              }
            }}
            className="text-gray-600 hover:text-blue-600"
          >
            {searchOpen ? <X size={20} /> : <Search size={20} />}
          </button>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/emmanuel-odongo-b1a9681a4/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-gray-600 hover:text-blue-600"
          >
            <FaLinkedin size={20} />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/98Emmanuel"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-gray-600 hover:text-blue-600"
          >
            <FaGithub size={20} />
          </a>

          {/* Email */}
          <a
            href="mailto:emmanuel.moi@ashesi.edu.gh"
            aria-label="Email"
            className="text-gray-600 hover:text-blue-600"
          >
            <Mail size={20} />
          </a>
        </div>
      </nav>

          {/* Search section */}
{searchOpen && (
  <div className="absolute z-50 border-t border-gray-200 bg-gray-50">
    <div className="mx-auto flex max-w-7xl justify-end px-6 py-4">
      <div className="relative w-[12.5%] min-w-55">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          autoFocus
          placeholder="Search..."
          className="w-full border border-gray-300 bg-white py-2 pl-9 pr-3 text-sm text-gray-900 outline-none focus:border-blue-500"
        />

        {/* Search results */}
        {searchQuery.trim() !== "" && (
          <div className="relative right-0 top-full z-100 mt-1 w-80 border border-gray-200 bg-white shadow-lg">
            {searchResults.length > 0 ? (
              <div>
                {searchResults.map((result) => (
                  <Link
                    key={`${result.title}-${result.href}`}
                    href={result.href}
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery("");
                    }}
                    className="block border-b border-gray-100 px-4 py-3 hover:bg-gray-50"
                  >
                    <p className="text-sm font-medium text-gray-900">
                      {result.title}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {result.description}
                    </p>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="px-4 py-4 text-sm text-gray-500">
                No results found for{" "}
                <span className="font-medium text-gray-900">
                  &quot;{searchQuery}&quot;
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  </div>
)}

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-gray-200 bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-gray-700 hover:bg-gray-100 hover:text-blue-600"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Projects */}
            <div className="space-y-1 rounded-md border border-gray-200 bg-gray-50 p-3">
              <button
                type="button"
                className="w-full text-left text-gray-700 hover:text-blue-600"
                onClick={() => setProjectsOpen(!projectsOpen)}
              >
                Projects
              </button>

              {projectsOpen && (
                <div className="mt-2 space-y-1">
                  {projectLinks.map((project) => (
                    <Link
                      key={project.href}
                      href={project.href}
                      className="block rounded-md px-3 py-2 text-gray-700 hover:bg-gray-100 hover:text-blue-600"
                      onClick={() => setMobileOpen(false)}
                    >
                      {project.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/education"
              className="rounded-md px-3 py-2 text-gray-700 hover:bg-gray-100 hover:text-blue-600"
              onClick={() => setMobileOpen(false)}
            >
              Education
            </Link>

            <Link
              href="/experience"
              className="rounded-md px-3 py-2 text-gray-700 hover:bg-gray-100 hover:text-blue-600"
              onClick={() => setMobileOpen(false)}
            >
              Experience
            </Link>

            {/* Mobile Search */}
            <button
              type="button"
              className="flex items-center gap-2 rounded-md px-3 py-2 text-left text-gray-700 hover:bg-gray-100 hover:text-blue-600"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <Search size={18} />
              Search
            </button>

            {/* Social links */}
            <div className="mt-3 flex items-center gap-4">
              <a
                href="https://www.linkedin.com/in/emmanuel-odongo-b1a9681a4/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-gray-600 hover:text-blue-600"
              >
                <FaLinkedin size={20} />
              </a>

              <a
                href="https://github.com/98Emmanuel"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-gray-600 hover:text-blue-600"
              >
                <FaGithub size={20} />
              </a>

              <a
                href="mailto:emmanuel.moi@ashesi.edu.gh"
                aria-label="Email"
                className="text-gray-600 hover:text-blue-600"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}