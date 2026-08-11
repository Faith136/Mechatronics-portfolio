import Link from "next/link";
import Image from "next/image";
import { Project } from "../types/project";

export default function ProjectCard({ project }: { project: Project }) {
  return (
   <div className="group flex flex-col items-center text-center gap-y-1">
         <div className="relative flex h-94 w-full items-center justify-center overflow-hidden">
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          className="object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>
 <Link
      href={`/projects/${project.slug}`}
          >
      <h3 className="text-2xl font-bold text-blue-600 group-hover:underline">
        {project.title}
      </h3>
</Link>
      <p className="mt-3 max-w-xs text-base italic text-gray-700">
        {project.description}
      </p>
    </div>
  );
}