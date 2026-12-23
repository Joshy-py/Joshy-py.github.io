import { Brain, Code, Terminal } from "lucide-react";

const skillGroups = [
    {
        title: "Languages",
        icon: Code,
        animation: "animate-fade-in-delay-1",
        skills: ["Python", "C/C++", "Rust", "Java", "JavaScript", "SQL", "R", "Verilog", "HTML/CSS", "x86-64 Assembly"]
    },
    {
        title: "Tools & Frameworks",
        icon: Terminal,
        animation: "animate-fade-in-delay-2",
        skills: ["React", "Flask", "Node.js", "Tailwind CSS", "REST APIs", "Pandas", "NumPy", "Git & GitHub", "Unix / Linux", "Docker", "Gemini API", "Arduino", "SCADA"]
    },
    {
        title: "Core Concepts",
        icon: Brain,
        animation: "animate-fade-in-delay-3",
        skills: ["Computer Systems", "Embedded Systems", "Digital Circuits", "Data Structures", "Algorithms", "Memory Hierarchy", "Linear Algebra", "Data Visualization", "LLMs"]
    }
]

export const SkillsSection = () => {
    return (
    <section id="skills" className="py-16 px-4 bg-background transition-colors duration-300">
        <div className="container mx-auto max-w-5xl">
            
            {/* Header */}
            <div className="text-center mb-12 animate-fade-in">
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-glow">
                    Technical Expertise
                </h2>
                <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
                    A snapshot of the languages, tools, and foundational concepts I work with.
                </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {skillGroups.map((group) => (
                    <div
                    key={group.title}
                    className={`card-hover bg-card border border-border rounded-xl p-6 flex flex-col ${group.animation}`}
                    >
                        <div className="flex items-center gap-4 mb-4 pb-3 border-b border-border">
                            <div className="p-2.5 rounded-full bg-primary/10">
                                <group.icon className="h-5 w-5 text-primary" />
                            </div>
                            <h3 className="text-xl font-semibold text-foreground">{group.title}</h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {group.skills.map((skill) => (
                                <span
                                key={skill}
                                className="px-3 py-1.5 text-sm font-medium rounded-full bg-foreground/5 text-foreground hover:bg-foreground/10 transition-colors duration-200 cursor-default"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
    );
};
