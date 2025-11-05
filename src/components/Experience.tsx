import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const experiences = [
  {
    company: "Firnas.Tech",
    role: "Full Stack Developer",
    period: "Dec 2023 – Present",
    location: "Remote",
    achievements: [
      "Developing and maintaining full-stack web apps using React.js, Next.js, and Laravel",
      "Integrating APIs and ensuring scalable, maintainable backend structure",
      "Collaborating with design teams to ensure consistent, responsive UI/UX"
    ]
  },
  {
    company: "Osso.ai",
    role: "Full Stack Developer",
    period: "Jan 2023 – Nov 2023",
    location: "Remote",
    achievements: [
      "Built and maintained Rolt CRM (app.rolt.store) using Vue.js + Laravel",
      "Developed shop discovery, booking, and digital service management features",
      "Improved system performance and automated internal workflows with n8n"
    ]
  },
  {
    company: "Firnas.Tech",
    role: "Junior Front-End Developer",
    period: "Jan 2022 – Dec 2022",
    location: "Remote",
    achievements: [
      "Assisted in developing reusable UI components using React.js and Tailwind CSS",
      "Supported debugging, code review, and performance optimization tasks"
    ]
  }
];

const Experience = () => {
  return (
    <section className="py-20 px-4" id="experience">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Professional Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card 
              key={index}
              className="p-6 md:p-8 hover:shadow-[var(--shadow-hover)] transition-all duration-300 bg-[var(--gradient-card)] border-2 hover:border-primary/20 animate-fade-in"
              style={{
                animationDelay: `${index * 150}ms`,
                animationFillMode: 'backwards'
              }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-1">{exp.role}</h3>
                  <p className="text-xl text-primary font-semibold">{exp.company}</p>
                </div>
                <div className="text-right">
                  <Badge variant="secondary" className="mb-2">{exp.period}</Badge>
                  <p className="text-sm text-muted-foreground">{exp.location}</p>
                </div>
              </div>

              <ul className="space-y-3">
                {exp.achievements.map((achievement, i) => (
                  <li key={i} className="flex gap-3 text-foreground/80">
                    <span className="text-accent mt-1.5">▹</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
