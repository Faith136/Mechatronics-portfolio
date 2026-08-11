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
  { label: "Courage Rover", href: "/projects/courage-rover" },
  { label: "Geckogator", href: "/projects/geckogator" },
  { label: "Remote Sensing", href: "/projects/remote-sensing" },
];

export default function Navbar() {
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        {/* Logo */}
        <Link href="/" className="text-2xl font-semibold text-blue-600">
          Emmanuel&apos;s Portfolio
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex items-center rounded-md border border-gray-200 bg-white p-2 text-gray-600 hover:border-gray-300 hover:text-blue-600 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Center nav links */}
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
            <button className="flex items-center gap-1 text-gray-700 hover:text-blue-600">
              Projects
              
            </button>

            {projectsOpen && (
              <div className="absolute left-0 top-full w-56 rounded-md border border-gray-200 bg-white py-2 shadow-lg">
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

          <Link href="/time-lapse-umd" className="text-gray-700 hover:text-blue-600">
            Time-Lapse UMD
          </Link>
          <Link href="/blog-posts" className="text-gray-700 hover:text-blue-600">
            Blog Posts
          </Link>
          
        </div>

        {/* Right icons */}
        <div className="hidden items-center gap-4 md:flex">
          <button
            aria-label="Search"
            className="text-gray-600 hover:text-blue-600"
          >
            <Search size={20} />
          </button>

          <a
            href="https://www.linkedin.com/in/your-profile/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-gray-600 hover:text-blue-600"
          >
            <FaLinkedin size={20} />
          </a>

          <a
            href="https://github.com/your-username"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-gray-600 hover:text-blue-600"
          >
            <FaGithub size={20} />
          </a>

          <a
            href="mailto:you@example.com"
            aria-label="Email"
            className="text-gray-600 hover:text-blue-600"
          >
            <Mail size={20} />
          </a>
        </div>
      </nav>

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
              href="/time-lapse-umd"
              className="rounded-md px-3 py-2 text-gray-700 hover:bg-gray-100 hover:text-blue-600"
              onClick={() => setMobileOpen(false)}
            >
              Time-Lapse UMD
            </Link>

            <Link
              href="/blog-posts"
              className="rounded-md px-3 py-2 text-gray-700 hover:bg-gray-100 hover:text-blue-600"
              onClick={() => setMobileOpen(false)}
            >
              Blog Posts
            </Link>

            <div className="mt-3 flex items-center gap-4">
              <a
                href="https://www.linkedin.com/in/your-profile/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-gray-600 hover:text-blue-600"
              >
                <FaLinkedin size={20} />
              </a>

              <a
                href="https://github.com/your-username"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-gray-600 hover:text-blue-600"
              >
                <FaGithub size={20} />
              </a>

              <a
                href="mailto:you@example.com"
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