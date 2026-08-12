import Navbar from "../components/Navbar";

export default function Experience() {
  

  return (
    <>
    <main className="mx-auto px-6 py-8 lg:px-8">
    <Navbar/>
    <section className="border-b border-gray-200 bg-gray-50 py-6 mb-8">
        <h1 className="text-center text-2xl font-normal text-gray-900">
          Experience
        </h1>
      </section>

{/* Work Experience */}
<section className="mt-20">
  <h2 className="text-3xl font-bold text-gray-900">
    Work Experience
  </h2>

  <div className="mt-8 space-y-12">
    {/* KOKO Networks Limited */}
    <div>
      <h3 className="text-xl font-semibold text-gray-900">
        Maintenance Engineer
      </h3>

      <p className="mt-1 text-gray-700">
        KOKO Networks Limited — Kisumu, Kenya
      </p>

      <p className="mt-1 text-gray-600">
        Aug 2023 – Dec 2024
      </p>

      <ul className="mt-4 list-disc space-y-2 pl-6 text-gray-700">
        <li>
          Installed and commissioned 200 automatic KOKO Points, 4 SDS*
          and 5 STS*.
        </li>

        <li>
          Implemented Scheduled Autonomous and Preventive maintenance
          thus reducing error rates and increasing efficiency by 20%.
        </li>

        <li>
          Worked with a smart IoT acquiring data used for scheduling
          maintenance and repair from field sensors.
        </li>

        <li>
          Integrated temperature, pressure and level sensors together
          with actuators – solenoid valves, motorized ball valves and
          DC motor pumps and improved control efficiency by 2%.
        </li>

        <li>
          Maintained and updated machine backup files – improved
          maintenance efficiency by 10%.
        </li>
      </ul>
    </div>

    {/* Spin-Knit Limited */}
    <div>
      <h3 className="text-xl font-semibold text-gray-900">
        Maintenance Engineer Electrical
      </h3>

      <p className="mt-1 text-gray-700">
        Spin-Knit Limited — Nakuru, Kenya
      </p>

      <p className="mt-1 text-gray-600">
        Nov 2022 – Aug 2023
      </p>

      <ul className="mt-4 list-disc space-y-2 pl-6 text-gray-700">
        <li>
          Installation and electrical maintenance of 30 textile
          machines.
        </li>

        <li>
          Design and modification of machine control panels on
          Automation Studio.
        </li>

        <li>
          Installing, commissioning, troubleshooting and correcting
          PLC, industrial sensors, pneumatic and hydraulic actuators.
        </li>

        <li>
          Interpretation of machine circuit diagrams and electrical
          schematics.
        </li>

        <li>
          Installed, maintained and commissioned Drives – Schneider,
          Delta.
        </li>
      </ul>
    </div>
  </div>
</section>

</main>
</>
  )
}