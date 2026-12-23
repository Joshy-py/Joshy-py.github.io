import { Code, Terminal, Brain } from "lucide-react";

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
            
                {/* Card 1: Languages */}
                <div className="card-hover bg-card border border-border rounded-xl p-6 flex flex-col animate-fade-in-delay-1">
                    <div className="flex items-center gap-4 mb-4 pb-3 border-b border-border">
                        <div className="p-2.5 rounded-full bg-primary/10">
                            <Code className="h-5 w-5 text-primary" />
                        </div>
                        <h3 className="text-xl font-semibold text-foreground">Languages</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1.5 text-sm font-medium rounded-full bg-foreground/5 text-foreground hover:bg-foreground/10 transition-colors duration-200 cursor-default">Python</span>
                        <span className="px-3 py-1.5 text-sm font-medium rounded-full bg-foreground/5 text-foreground hover:bg-foreground/10 transition-colors duration-200 cursor-default">C</span>
                        <span className="px-3 py-1.5 text-sm font-medium rounded-full bg-foreground/5 text-foreground hover:bg-foreground/10 transition-colors duration-200 cursor-default">Java</span>
                        <span className="px-3 py-1.5 text-sm font-medium rounded-full bg-foreground/5 text-foreground hover:bg-foreground/10 transition-colors duration-200 cursor-default">JavaScript</span>
                        <span className="px-3 py-1.5 text-sm font-medium rounded-full bg-foreground/5 text-foreground hover:bg-foreground/10 transition-colors duration-200 cursor-default">Assembly</span>
                    </div>
                </div>

                {/* Card 2: Tools & Frameworks */}
                <div className="card-hover bg-card border border-border rounded-xl p-6 flex flex-col animate-fade-in-delay-2">
                    <div className="flex items-center gap-4 mb-4 pb-3 border-b border-border">
                        <div className="p-2.5 rounded-full bg-primary/10">
                            <Terminal className="h-5 w-5 text-primary" />
                        </div>
                        <h3 className="text-xl font-semibold text-foreground">Tools & Frameworks</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1.5 text-sm font-medium rounded-full bg-foreground/5 text-foreground hover:bg-foreground/10 transition-colors duration-200 cursor-default">Git & GitHub</span>
                        <span className="px-3 py-1.5 text-sm font-medium rounded-full bg-foreground/5 text-foreground hover:bg-foreground/10 transition-colors duration-200 cursor-default">Unix / Linux</span>
                        <span className="px-3 py-1.5 text-sm font-medium rounded-full bg-foreground/5 text-foreground hover:bg-foreground/10 transition-colors duration-200 cursor-default">Docker</span>
                        <span className="px-3 py-1.5 text-sm font-medium rounded-full bg-foreground/5 text-foreground hover:bg-foreground/10 transition-colors duration-200 cursor-default">Node.js</span>
                        <span className="px-3 py-1.5 text-sm font-medium rounded-full bg-foreground/5 text-foreground hover:bg-foreground/10 transition-colors duration-200 cursor-default">Tailwind CSS</span>
                    </div>
                </div>

                {/* Card 3: Core Concepts */}
                <div className="card-hover bg-card border border-border rounded-xl p-6 flex flex-col animate-fade-in-delay-3">
                    <div className="flex items-center gap-4 mb-4 pb-3 border-b border-border">
                        <div className="p-2.5 rounded-full bg-primary/10">
                            <Brain className="h-5 w-5 text-primary" />
                        </div>
                        <h3 className="text-xl font-semibold text-foreground">Core Concepts</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1.5 text-sm font-medium rounded-full bg-foreground/5 text-foreground hover:bg-foreground/10 transition-colors duration-200 cursor-default">Computer Systems</span>
                        <span className="px-3 py-1.5 text-sm font-medium rounded-full bg-foreground/5 text-foreground hover:bg-foreground/10 transition-colors duration-200 cursor-default">Linear Algebra</span>
                        <span className="px-3 py-1.5 text-sm font-medium rounded-full bg-foreground/5 text-foreground hover:bg-foreground/10 transition-colors duration-200 cursor-default">Data Structures</span>
                        <span className="px-3 py-1.5 text-sm font-medium rounded-full bg-foreground/5 text-foreground hover:bg-foreground/10 transition-colors duration-200 cursor-default">Algorithms</span>
                        <span className="px-3 py-1.5 text-sm font-medium rounded-full bg-foreground/5 text-foreground hover:bg-foreground/10 transition-colors duration-200 cursor-default">Memory Hierarchy</span>
                    </div>
                </div>

            </div>
        </div>
    </section>
    );
};