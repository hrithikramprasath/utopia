export interface Project {
    title: string;
    description: string;
    tech?: string[];
    link: string;
    year?: number; //optional field 
    vibecoded?: boolean; //optional field
}

export const projects: Project[] = [
    {
        title: "Utopia",
        description: "A personal website build to familiarise my self with Next.js, Typescript and Tailwind CSS",
        tech: [
            "Next.js",
            "Typescript",
            "Tailwind CSS"
        ],
        link: "https://github.com/hrithikramprasath",
        year: 2026,
        vibecoded: false
    },
    {
        title: "MacShell",
        description: "MacOS Tahoe-like shell for Hyprland - Involves custom features built by me :)",
        link: "https://github.com/hrithikramprasath/MacShell",
        year: 2026,
        vibecoded: true
    }
] //plan on adding more projects soon - its really repetitive.