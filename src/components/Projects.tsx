import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Rolt CRM",
    description: "Full-stack CRM and booking platform for US-based businesses with shop discovery, booking, and digital service management features.",
    tech: ["Vue.js", "Laravel", "MySQL", "RESTful API"],
    link: "https://app.rolt.store"
  },
  {
    title: "2nd Home",
    description: "Student accommodation search and booking platform with advanced filtering and real-time availability updates.",
    tech: ["Next.js", "React", "Tailwind CSS", "API Integration"],
    link: "#"
  },
  {
    title: "Ideapay",
    description: "Platform connecting entrepreneurs with investors, featuring project showcases and secure communication channels.",
    tech: ["React.js", "Node.js", "MongoDB", "REST API"],
    link: "#"
  }
];

const Projects = () => {
  return (
    <section className="py-20 px-4" id="projects">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Selected Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index}
              className="p-6 hover:shadow-[var(--shadow-hover)] transition-all duration-300 bg-[var(--gradient-card)] border-2 hover:border-primary/20 hover:translate-y-[-8px] flex flex-col animate-fade-in"
              style={{
                animationDelay: `${index * 100}ms`,
                animationFillMode: 'backwards'
              }}
            >
              <h3 className="text-2xl font-bold text-foreground mb-3">{project.title}</h3>
              <p className="text-foreground/70 mb-4 flex-grow">{project.description}</p>
              
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <Badge 
                      key={i} 
                      variant="outline"
                      className="border-primary/50 text-primary"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {project.link !== "#" && (
                  <Button 
                    variant="outline" 
                    className="w-full gap-2 group"
                    asChild
                  >
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      View Project
                      <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
