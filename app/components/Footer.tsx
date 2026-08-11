// src/components/Footer.tsx
import Link from "next/link";
import {  Mail, Cog } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white-200 bg-slate-900">
      {/* circuit-trace divider */}
      <svg
        className="absolute -top-px left-0 h-2 w-full text-slate-700"
        viewBox="0 0 400 8"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0 4H60L70 0L80 8L90 4H160L170 8L180 0L190 4H260L270 0L280 8L290 4H400"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <div className="mx-auto max-w-5xl px-6 py-6 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          {/* signature */}
          <div className="w-full sm:w-auto">
            <p className="inline-flex items-center justify-center gap-2 text-sm font-medium text-slate-200 sm:justify-start">
              <Cog size={16} className="text-blue-500" />
              Built with mechanisms, circuits, and a little code.
            </p>
            <p className="mt-2 text-xs text-slate-400 sm:mt-1">
              © {year} M.O.E — Mechatronics Engineer
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
