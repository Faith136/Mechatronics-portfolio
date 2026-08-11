import Footer from "./components/Footer";
import Navbar from "./components/Navbar"
//import ProjectGrid from "./components/ProjectGrid";
import Projects from "./projects/page";


export default function Home() {
  return (
    <>
        <main className="mx-auto px-6 py-8 lg:px-8">
      <Navbar />

      {/* Page title band */}
      <section className="border-b border-gray-200 bg-gray-50 py-6 mb-8">
        <h1 className="text-center text-2xl font-normal text-gray-900">
          Home
        </h1>
      </section>

      {/* Bio content */}
      
        <p className="mb-6 text-lg leading-relaxed text-gray-800">
          Im an engineer who enjoys tinkering and prototyping, especially
          with mechatronics (mechanics and electronics). In December 2020, I
          graduated from the University of Maryland with a Masters of
          Engineering in Robotics. In May 2019, I completed my B.S. in
          Mechanical Engineering at the University of Maryland. In mid 2020, I
          passed the Fundamentals of Engineering exam and am now a certified
          Engineer in Training in Maryland. I&apos;m a published first
          co-author too. You can read{" "}
         </p>

        <p className="text-lg leading-relaxed text-gray-800">
          This website chronicles some of the projects Ive worked on as
          a student at the University of Maryland and beyond. Many of them
          were for classes but some were independent. I learned a tremendous
          amount through the realization of each of these projects, and wrote
          several of these write-ups as a learning resource to help others
          facing similar projects. These projects span a wide spectrum of
          engineering topics, including CAD (mostly SolidWorks, but some Creo,
          Inventor, Fusion360, and SketchUp), additive manufacturing/3D
          printing (FDM/FFF, and Polyjet/Multijet), Arduino, Raspberry Pi,
          image processing/computer vision, MATLAB, Python, OpenCV, C, C++,
          circuits (breadboard and PCB), robot modeling, robot simulation
          (V-REP, Gazebo, ROS), human factors considerations, sensors,
          actuation (servos, stepper motors, DC motors), and modular design.
        </p>
      

       <section className="mt-12">
        <Projects />
      </section>
       
      
      </main>
    <Footer/>
    </>
  );
}
