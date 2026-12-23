import { Github, Linkedin, Mail } from "lucide-react";

const contacts = [
    {
        label: "Email",
        value: "ijakoda2@gmail.com",
        href: "mailto:ijakoda2@gmail.com",
        icon: Mail
    },
    {
        label: "LinkedIn",
        value: "joshua-akoda",
        href: "https://www.linkedin.com/in/joshua-akoda",
        icon: Linkedin
    },
    {
        label: "GitHub",
        value: "Joshy-py",
        href: "https://github.com/Joshy-py",
        icon: Github
    }
]

export const ContactSection = () => {
    return (
    <section id="contact" className="py-24 px-4 relative">
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                Get In <span className="text-primary">Touch</span>
            </h2>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12">
                Want to talk about a project, an internship or anything else? Email is the best way to reach me.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {contacts.map((contact) => (
                    <a
                    key={contact.label}
                    href={contact.href}
                    {...(contact.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                    className="card-hover bg-card border border-border rounded-xl p-6 flex flex-col items-center gap-3"
                    >
                        <span className="p-3 rounded-full bg-primary/10">
                            <contact.icon className="h-6 w-6 text-primary" />
                        </span>
                        <span className="font-semibold text-lg">{contact.label}</span>
                        <span className="text-muted-foreground break-all">{contact.value}</span>
                    </a>
                ))}
            </div>
        </div>
    </section>
    );
};
