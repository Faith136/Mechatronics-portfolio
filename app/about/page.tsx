
"use client";

import Navbar from "../components/Navbar";

export default function About() {
  

  return (
    <>
    <main className="mx-auto px-6 py-8 lg:px-8">
    <Navbar/>
    <section className="border-b border-gray-200 bg-gray-50 py-6 mb-8">
        <h1 className="text-center text-2xl font-normal text-gray-900">
          About Me
        </h1>
      </section>
    
  <div>
   
     <p className="mb-6 text-lg leading-relaxed text-gray-800">
      Embedded Systems Engineer with practical experience developing firmware
      for STM32 ARM Cortex-M microcontrollers using Embedded C. Experienced in
      low-level driver development, FreeRTOS, hardware-software integration,
      UART, SPI, I²C, OneWire, and embedded debugging using oscilloscopes.
      Combines industrial automation experience with embedded firmware
      development to build reliable embedded products integrating sensors,
      actuators, and intelligent control systems.
    </p>
  </div>

  {/* Core Competencies */}
  <section className="mt-12">
  <h2 className="text-2xl font-semibold text-gray-900">
    Core Embedded Systems Competencies
  </h2>

  <ul className="mt-6 list-disc space-y-3 pl-6 text-gray-700">
    <li>Embedded C, Bare-metal Programming, Driver Development</li>
    <li>FreeRTOS, Tasks, Queues, Semaphores</li>
    <li>STM32L476RG, ARM Cortex-M</li>
    <li>UART, SPI, I²C, OneWire, GPIO, ADC, Timers, PWM, Interrupts</li>
    <li>Oscilloscope, Logic Analyzer (Foundational), Hardware Bring-up, PCB Testing</li>
    <li>STM32CubeIDE, STM32CubeMX, Git, GitHub, KiCad, MATLAB, Simulink</li>
  </ul>
</section> 
{/* Co-Curricular Activities */}
<section className="mt-20">
  <h2 className="text-2xl font-bold text-gray-900">
    Co-Curricular Activities
  </h2>

  <div className="mt-8">
    <h3 className="text-xl font-semibold text-gray-900">
      Team Lead, Embedded Systems
    </h3>

    <p className="mt-1 text-gray-600">
      May 2025 – June 2025
    </p>

    <ul className="mt-4 list-disc space-y-2 pl-6 text-gray-700">
      <li>
        Led a team of 5 students in designing and building the automatic
        fall detection system.
      </li>

      <li>
        The team led implemented power saving modes thus achieving 20%
        power saved on the system.
      </li>
    </ul>
  </div>
</section>

{/* Technical Skills */}
<section className="mt-20">
  <h2 className="text-2xl font-bold text-gray-900">
    Technical Skills
  </h2>

  <div className="mt-8 space-y-5">
    <div>
      <h3 className="font-semibold text-gray-900">
        Programming Languages
      </h3>

      <p className="mt-1 text-gray-700">
        C (bare metal), Python, PLC Ladder Diagrams.
      </p>
    </div>

    <div>
      <h3 className="font-semibold text-gray-900">
        Software/Tools
      </h3>

      <p className="mt-1 text-gray-700">
        Automation Studio, STM32Cube IDE, ISP Soft, AutoCAD Electrical,
        Simulink.
      </p>
    </div>

    <div>
      <h3 className="font-semibold text-gray-900">
        Technologies
      </h3>

      <p className="mt-1 text-gray-700">
        Robotics, Embedded Systems, Control Systems, Machine Learning,
        Artificial Intelligence.
      </p>
    </div>

    <div>
      <h3 className="font-semibold text-gray-900">
        Other
      </h3>

      <p className="mt-1 text-gray-700">
        Prototyping.
      </p>
    </div>
  </div>
</section>   
  
</main>
    </>
  );
}