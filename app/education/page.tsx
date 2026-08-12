"use client";

import Navbar from "../components/Navbar";

export default function Education() {
  return (
    <>
      <main className="mx-auto px-6 py-8 lg:px-8">
        <Navbar />

        <section className="mb-6 border-b border-gray-200 bg-gray-50 py-4 sm:mb-8 sm:py-6">
          <h1 className="text-center text-xl font-normal text-gray-900 sm:text-2xl">
            Education
          </h1>
        </section>

        <section>
          <div className="mt-4 space-y-8 sm:mt-6 sm:space-y-10">
            {/* Ashesi University */}
            <div className="wrap-break-word">
              <h3 className="text-lg font-semibold text-gray-900 sm:text-xl">
                MSc / MAS Mechatronics Engineering
              </h3>

              <p className="mt-1 text-sm text-gray-700 sm:text-base">
                Ashesi University — Brekusu, Eastern Region
              </p>

              <p className="mt-1 text-sm text-gray-600 sm:text-base">
                Expected Date of Graduation: Dec 2027
              </p>

              <p className="mt-2 text-sm text-gray-700 sm:text-base">
                Cumulative GPA: 3.4/4.00
              </p>

              <p className="mt-3 text-sm leading-relaxed text-gray-700 sm:text-base">
                <span className="font-medium">Relevant Courses:</span>{" "}
                Advanced Control Systems, Robotics, Embedded Systems,
                Machine Learning for Automation, Industrial Automation,
                Embedded systems
              </p>
            </div>

            {/* Moi University */}
            <div className="wrap-break-word">
              <h3 className="text-lg font-semibold text-gray-900 sm:text-xl">
                BSc. Electrical Engineering
              </h3>

              <p className="mt-1 text-sm text-gray-700 sm:text-base">
                Moi University — Eldoret, Uasin Gishu
              </p>

              <p className="mt-1 text-sm text-gray-600 sm:text-base">
                Date of Graduation: Jun 2022
              </p>

              <p className="mt-2 text-sm text-gray-700 sm:text-base">
                Cumulative GPA: 3.5/4.00
              </p>

              <p className="mt-3 text-sm leading-relaxed text-gray-700 sm:text-base">
                <span className="font-medium">Relevant Courses:</span>{" "}
                Power Systems, PLC, Programming, Circuit Design
              </p>
            </div>
          </div>
          <section className="mt-20">
          <h2 className="text-xl font-bold text-gray-900">
            Certifications & Awards
          </h2>

          <div className="mt-8 space-y-6">
            <div>
              <li className="text-lg font-semibold text-gray-900">
                AutoCAD Electrical
              </li>

              <p className="mt-1 text-gray-700">
                Udemy — April 2025
              </p>
            </div>

            <div>
              <li className="text-lg font-semibold text-gray-900">
                Embedded Systems
              </li>

              <p className="mt-1 text-gray-700">
                Udemy — December 2025
              </p>
            </div>

            <div>
              <li className="text-lg font-semibold text-gray-900">
                PLC Programming & HMI Design
              </li>

              <p className="mt-1 text-gray-700">
                Udemy — August 2025
              </p>
            </div>
          </div>
        </section>
        </section>
      </main>
    </>
  );
}