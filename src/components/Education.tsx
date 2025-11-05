import { Card } from "@/components/ui/card";
import { GraduationCap, Award } from "lucide-react";

const Education = () => {
  return (
    <section className="py-20 px-4 bg-muted/30" id="education">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Education & Volunteer
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-8 hover:shadow-[var(--shadow-hover)] transition-all duration-300 bg-[var(--gradient-card)] border-2 hover:border-primary/20">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <GraduationCap className="w-8 h-8 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground mb-2">BS in Computer Science</h3>
                <p className="text-lg text-primary font-semibold mb-2">
                  Abbottabad University of Science and Technology
                </p>
                <p className="text-muted-foreground">Graduation: 2023</p>
              </div>
            </div>
          </Card>

          <Card className="p-8 hover:shadow-[var(--shadow-hover)] transition-all duration-300 bg-[var(--gradient-card)] border-2 hover:border-primary/20">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-accent/10">
                <Award className="w-8 h-8 text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground mb-2">Volunteer Member</h3>
                <p className="text-lg text-accent font-semibold mb-2">
                  Association of Computing Machinery (ACM)
                </p>
                <p className="text-muted-foreground mb-3">Sep 2019 – Sep 2022</p>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li className="flex gap-2">
                    <span className="text-accent">▹</span>
                    <span>Organized workshops and tech events</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent">▹</span>
                    <span>Contributed to educational resources</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Education;
