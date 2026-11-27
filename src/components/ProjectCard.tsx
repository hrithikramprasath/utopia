import { Project } from "@/data/Projects";

interface ProjectCardProps {
    project: Project; //basically means if any object which is associated to project is entered, it must match with the class Projects
}

export function ProjectCard({ project: items }: ProjectCardProps) {
    return (
        <a
            href={items.link}
            target="_blank"
            rel="noopener noreferrer" //opens link in new tab
            className="block rounded-xl border border-zinc-800 p-5 transition hover:border-zinc-500"
        >
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{items.title}</h3>
                {items.year && (
                    <span className="text-xs text-zinc-500">{items.year}</span>
                )}
            </div>

            <p className="mt-2 text-sm text-zinc-400">{items.description}</p>

            {items.tech && (
                <div className="mt-4 flex flex-wrap gap-2">
                    {items.tech.map((tech) => (
                        <span
                            key={tech}
                            className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-300"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            )}
        </a>

    )
} //used AI for styling from line 20 to 36 because am too lazy to do it myself :/