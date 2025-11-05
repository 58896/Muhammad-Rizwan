import { Card } from "@/components/ui/card";
import { Code2, Database, Palette, Wrench, Zap, Globe } from "lucide-react";

const techIcons = [
  { Icon: Code2, name: "React.js", color: "text-[#61DAFB]", delay: "0" },
  { Icon: Code2, name: "Next.js", color: "text-foreground", delay: "100" },
  { Icon: Code2, name: "Vue.js", color: "text-[#42B883]", delay: "200" },
  { Icon: Database, name: "Laravel", color: "text-[#FF2D20]", delay: "300" },
  { Icon: Palette, name: "Tailwind", color: "text-[#06B6D4]", delay: "400" },
  { Icon: Code2, name: "JavaScript", color: "text-[#F7DF1E]", delay: "500" },
  { Icon: Database, name: "MySQL", color: "text-[#4479A1]", delay: "600" },
  { Icon: Database, name: "MongoDB", color: "text-[#47A248]", delay: "700" },
  { Icon: Wrench, name: "Git", color: "text-[#F05032]", delay: "800" },
  { Icon: Zap, name: "n8n", color: "text-primary", delay: "900" },
  { Icon: Globe, name: "REST API", color: "text-accent", delay: "1000" },
  { Icon: Code2, name: "TypeScript", color: "text-[#3178C6]", delay: "1100" },
];

const TechStack = () => {
  return (
    <section className="py-20 px-4" id="tech-stack">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Tech Stack
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Modern technologies I use to build scalable and performant applications
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {techIcons.map(({ Icon, name, color, delay }) => (
            <Card 
              key={name}
              className="p-6 hover:shadow-[var(--shadow-hover)] transition-all duration-300 bg-[var(--gradient-card)] border-2 hover:border-primary/20 hover:scale-110 group cursor-pointer"
              style={{
                animation: `fade-in 0.5s ease-out ${delay}ms backwards`
              }}
            >
              <div className="flex flex-col items-center gap-3 text-center">
                <div className={`${color} group-hover:scale-125 transition-transform duration-300`}>
                  <Icon className="w-12 h-12" strokeWidth={1.5} />
                </div>
                <p className="font-semibold text-sm">{name}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
