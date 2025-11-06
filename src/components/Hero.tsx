import { Button } from "@/components/ui/button";
import { Github, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background dark:from-slate-900/50 dark:to-slate-800 -z-10" />

      <div className="max-w-4xl mx-auto text-center space-y-8">
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            <TypeAnimation
              sequence={[
                "Muhammad Rizwan",
                1000,
                "Full Stack Developer",
                1000,
                "React Expert",
                1000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </h1>
          <motion.p
            className="text-2xl md:text-3xl text-muted-foreground font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Crafting Digital Experiences
          </motion.p>
        </motion.div>

        <motion.p
          className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          Building scalable web applications with 3+ years of experience in
          React, Next.js, Vue.js, and Laravel. Passionate about creating elegant
          solutions to complex problems.
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>Riyadh, Saudi Arabia</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            <span>+966 56 581 5529</span>
          </div>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-4 pt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <Button
            size="lg"
            className="gap-2 hover:scale-105 transition-transform"
            onClick={() => {
              const contactSection = document.querySelector("#contact");
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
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
          >
            <Github className="w-4 h-4" />
            View Projects
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
