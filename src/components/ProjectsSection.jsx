import { Cpu, Github } from "lucide-react";
import mealbotImage from "@/projects/mealbot_output.png";

const projects = [
    {
        id: 1,
        title: "MealBot",
        description: "An AI-powered nutrition tracking app that generates personalized meal plans with the Gemini API. Built by a team of three, with a Flask REST backend and a modular React front end.",
        image: mealbotImage,
        imageAlt: "MealBot home screen with meal prep prompt suggestions and a chat box",
        tags: ["Python", "React", "Flask", "Tailwind CSS", "Gemini API"],
        repo: "https://github.com/Iuumi/mealbot__bitcamp2025"
    },
    {
        id: 2,
        title: "Custom Operating System",
        description: "A bare-metal operating system written in Rust for an STM32-based ARM board. It has a priority-based preemptive task scheduler, static memory management, and custom interrupt handlers and drivers for UART and I2C.",
        icon: Cpu,
        tags: ["Rust", "ARM", "STM32", "Embedded Systems"]
    }
]

export const ProjectsSection = () => {
    return (
    <section id="projects" className="py-24 px-4 relative">
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                Featured <span className="text-primary">Projects</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map((project) => (
                    <div
                    key={project.id}
                    className="card-hover bg-card border border-border rounded-xl overflow-hidden text-left"
                    >
                        {project.image ? (
                            <img
                            src={project.image}
                            alt={project.imageAlt}
                            width={1918}
                            height={1126}
                            className="w-full h-auto border-b border-border"
                            />
                        ) : (
                            <div className="aspect-[1918/1126] flex items-center justify-center bg-primary/10 border-b border-border">
                                <project.icon className="h-20 w-20 text-primary" />
                            </div>
                        )}
                        <div className="p-6">
                            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                            <p className="text-muted-foreground mb-4">{project.description}</p>
                            <div className="flex flex-wrap gap-2">
                                {project.tags.map((tag) => (
                                    <span
                                    key={tag}
                                    className="px-3 py-1 text-sm font-medium rounded-full bg-primary/10 text-primary"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            {project.repo && (
                                <a
                                href={project.repo}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View ${project.title} code on GitHub`}
                                className="mt-5 inline-flex items-center gap-2 font-medium text-foreground/80 hover:text-primary transition-colors duration-300"
                                >
                                    <Github className="h-5 w-5" />
                                    View Code
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
    );
};
