import { ChartColumn, Code, Cpu } from "lucide-react";


export const AboutSection = () => {
    return (
    <section id="about" className="py-24 px-4 relative">
        {" "}
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                About <span className="text-primary"> Me</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h3 className="text-2xl font-semibold">Passionate Full-Stack Developer & Embedded Systems Engineer</h3>

                    <p className="text-muted-foreground">
                        I'm a computer engineering student at the University of Maryland, graduating in May 2028. I work across the stack, from React front ends and Flask APIs down to bare-metal Rust on ARM boards.
                    </p>

                    <p className="text-muted-foreground">
                        I like projects where software meets hardware. I've programmed Arduino controllers for a model railroad simulation and written my own operating system for an STM32 board. On campus, I served as Corporate Chair of Kappa Theta Pi, a professional technology fraternity, where I connected members with tech companies.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                        <a href="#contact" className="astral-button"> 
                            Get In Touch
                        </a>
                        <a href="/Joshua_Akoda_Resume.pdf" download className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"> 
                            Download Resume
                        </a>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <Code className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">Full-Stack Development</h4>
                                <p className="text-muted-foreground">Web apps with React and Tailwind CSS on the front end, and Python, Flask and SQL behind them.</p>
                            </div>
                        </div>
                    </div>
                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <Cpu className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">Embedded Systems</h4>
                                <p className="text-muted-foreground">Bare-metal Rust and C/C++ on STM32 and Arduino, including a task scheduler, interrupt handlers and UART and I2C drivers.</p>
                            </div>
                        </div>
                    </div>
                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <ChartColumn className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">Data & Research</h4>
                                <p className="text-muted-foreground">Cleaning, analyzing and visualizing survey data in R as an undergraduate researcher studying computing ethics.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    );
};