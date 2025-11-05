import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[var(--gradient-hero)] -z-10" />
      
      <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Muhammad Rizwan
          </h1>
          <p className="text-2xl md:text-3xl text-muted-foreground font-medium">
            Full Stack Developer
          </p>
        </div>

        <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed">
          Building scalable web applications with 3+ years of experience in React, Next.js, Vue.js, and Laravel. 
          Passionate about creating elegant solutions to complex problems.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>Riyadh, Saudi Arabia</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            <span>+966 56 581 5529</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Button 
            size="lg" 
            className="gap-2 hover:scale-105 transition-transform"
            onClick={() => {
              const contactSection = document.querySelector('#contact');
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            <Mail className="w-4 h-4" />
            Get in Touch
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="gap-2 hover:scale-105 transition-transform"
            asChild
          >
            <a href="https://github.com/58896" target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4" />
              GitHub
            </a>
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="gap-2 hover:scale-105 transition-transform"
            asChild
          >
            <a href="https://www.linkedin.com/in/muhammad-rizwan-2964b11a1/" target="_blank" rel="noopener noreferrer">
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
