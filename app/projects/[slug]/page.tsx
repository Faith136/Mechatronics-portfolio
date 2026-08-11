import { projects } from "@/app/data/project";
import { notFound } from "next/navigation";
import Image from "next/image";
import Navbar from "@/app/components/Navbar";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = projects.find(
    (project) => project.slug === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <article className="mx-auto max-w-4xl px-6 py-16">

        {/* Project title */}
        <h1 className="text-4xl font-bold text-gray-900">
          {project.title}
        </h1>

        {/* Short description */}
        <p className="mt-2 text-lg italic text-gray-600">
          {project.description}
        </p>

        {/* Cover image */}
        <div className="relative mt-8 h-96 w-full">
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-contain"
          />
        </div>

        {/* Project information */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-y border-gray-200 py-8 sm:grid-cols-3">

          <div>
            <h3 className="font-semibold text-gray-900">
              Year
            </h3>
            <p className="mt-1 text-gray-600">
              {project.year}
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              Role
            </h3>
            <p className="mt-1 text-gray-600">
              {project.role}
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              Category
            </h3>
            <p className="mt-1 text-gray-600">
              {project.category}
            </p>
          </div>

        </div>

        {/* Overview */}
        <section className="mt-14">
          <h2 className="text-3xl font-bold text-gray-900">
            Overview
          </h2>

          <p className="mt-4 leading-8 text-gray-700">
            {project.overview}
          </p>
        </section>

        {/* Challenge */}
        <section className="mt-12">
          <h2 className="text-3xl font-bold text-gray-900">
            Challenge
          </h2>

          <p className="mt-4 leading-8 text-gray-700">
            {project.challenge}
          </p>
        </section>

        {/* Design Process */}
        <section className="mt-12">
          <h2 className="text-3xl font-bold text-gray-900">
            Design Process
          </h2>

          <p className="mt-4 leading-8 text-gray-700">
            {project.designProcess}
          </p>
        </section>

        {/* Mechanical Design */}
        <section className="mt-12">
          <h2 className="text-3xl font-bold text-gray-900">
            Mechanical Design
          </h2>

          <p className="mt-4 leading-8 text-gray-700">
            {project.mechanicalDesign}
          </p>
        </section>

        {/* Tools */}
        <section className="mt-12">
          <h2 className="text-3xl font-bold text-gray-900">
            Tools & Technologies
          </h2>

          <div className="mt-5 flex flex-wrap gap-3">
            {project.tools?.map((tool) => (
              <span
                key={tool}
                className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700"
              >
                {tool}
              </span>
            ))}
          </div>
        </section>

        {/* Testing */}
        <section className="mt-12">
          <h2 className="text-3xl font-bold text-gray-900">
            Testing
          </h2>

          <p className="mt-4 leading-8 text-gray-700">
            {project.testing}
          </p>
        </section>

        {/* Results */}
        <section className="mt-12">
          <h2 className="text-3xl font-bold text-gray-900">
            Results
          </h2>

          <p className="mt-4 leading-8 text-gray-700">
            {project.results}
          </p>
        </section>

        {/* Project Gallery */}
        {project.images && project.images.length > 0 && (
          <section className="mt-16">
            <h2 className="text-3xl font-bold text-gray-900">
              Project Gallery
            </h2>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {project.images.map((image, index) => (
                <div
                  key={`${image}-${index}`}
                  className="relative h-72 w-full overflow-hidden"
                >
                  <Image
                    src={image}
                    alt={`${project.title} project image ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

      </article>
    </>
  );
}