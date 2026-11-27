import { projects } from "@/data/Projects";
import { ProjectCard } from "@/components/ProjectCard";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <section>
        <h1 className="text-4xl font-bold tracking-tight">
          Hi, I&apos;m Hrithik
        </h1>
        <p className="mt-4 text-lg text-zinc-400">
          Building things with Python and love using AI to help me work.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold">Projects</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} /> // used AI to help here
          ))}
        </div>
      </section>
    </main>
  );
}