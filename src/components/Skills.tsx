import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    title: "Languages",
    skills: ["JavaScript (ES6+)", "PHP", "HTML5", "CSS3", "TypeScript"]
  },
  {
    title: "Frameworks & Libraries",
    skills: ["React.js", "Next.js", "Vue.js", "Laravel", "Tailwind CSS", "Bootstrap"]
  },
  {
    title: "Databases",
    skills: ["MySQL", "MongoDB"]
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "VS Code", "Postman", "n8n"]
  },
  {
    title: "Concepts",
    skills: ["RESTful APIs", "MVC", "SPA", "Responsive Design", "UI Optimization", "Workflow Automation"]
  }
];

const Skills = () => {
  return (
    <section className="py-20 px-4 bg-muted/30" id="skills">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Skills & Expertise
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Core competencies and technical knowledge across the full development stack
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Card 
              key={index}
              className="p-6 hover:shadow-[var(--shadow-hover)] transition-all duration-300 bg-[var(--gradient-card)] border-2 hover:border-primary/20 hover:scale-105 animate-fade-in"
              style={{
                animationDelay: `${index * 100}ms`,
                animationFillMode: 'backwards'
              }}
            >
              <h3 className="text-xl font-bold text-primary mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <Badge 
                    key={i} 
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
