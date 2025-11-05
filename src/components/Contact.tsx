import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";

const Contact = () => {
  return (
    <section className="py-20 px-4" id="contact">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Get In Touch
        </h2>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
          I'm currently open to new opportunities and interesting projects. 
          Whether you have a question or just want to say hi, feel free to reach out!
        </p>

        <Card className="p-8 bg-[var(--gradient-card)] border-2 hover:border-primary/20 transition-all duration-300">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="flex flex-col items-center gap-3">
              <div className="p-4 rounded-full bg-primary/10">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Email</p>
                <p className="font-medium">khanr2389@gmail.com</p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="p-4 rounded-full bg-primary/10">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Phone</p>
                <p className="font-medium">+966 56 581 5529</p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="p-4 rounded-full bg-primary/10">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Location</p>
                <p className="font-medium">Riyadh, Saudi Arabia</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              size="lg" 
              className="hover:scale-105 transition-transform gap-2"
              asChild
            >
              <a href="mailto:khanr2389@gmail.com">
                <Mail className="w-4 h-4" />
                Email Me
              </a>
            </Button>
            <Button 
              variant="outline"
              size="lg" 
              className="hover:scale-105 transition-transform gap-2"
              asChild
            >
              <a href="tel:+966565815529">
                <Phone className="w-4 h-4" />
                Call Me
              </a>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Contact;
