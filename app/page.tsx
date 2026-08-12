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
          A highly motivated blended Electrical and Mechatronics Engineer with experience in power, automation, and embedded
systems. Skilled in designing industrial machine automation, plant maintenance, and integrating sensors and actuators for
industrial applications. Seeking opportunities to apply my technical knowledge to solve complex engineering challenges in
automation, embedded systems, and robotics..
         </p>

    
      

       <section className="mt-8">
        <Projects />
      </section>
       
      
      </main>
    <Footer/>
    </>
  );
}
