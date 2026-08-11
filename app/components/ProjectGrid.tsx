import { projects } from "../data/project";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="mb-10 text-center text-lg text-gray-900">
The projects listed below are posted in reverse chronological order (with the most recent towards the top). Click on each project below to learn more.
      </p>

      <div className="grid grid-cols-1 gap-16 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}