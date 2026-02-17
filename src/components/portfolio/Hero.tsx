import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Briefcase, FolderOpen, FlaskConical } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.png";

const stats = [
  { icon: Briefcase, label: "Internships", value: "3" },
  { icon: FolderOpen, label: "Projects", value: "4+" },
  { icon: FlaskConical, label: "Research", value: "Ongoing" },
];

const Hero = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-accent/10 blur-[120px]" />

      <div className="container relative z-10 mx-auto px-4">
        <div className="flex flex-col items-center text-center gap-8">
          {/* Avatar */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary to-accent opacity-75 blur animate-pulse-glow" />
              <Avatar className="relative h-32 w-32 border-2 border-primary/50">
                <AvatarImage src={profilePhoto} alt="Sivaganesh Harikrishnan" className="object-cover object-right-top scale-125" />
                <AvatarFallback className="bg-muted text-2xl font-bold text-gradient">SH</AvatarFallback>
              </Avatar>
            </div>
          </motion.div>

          {/* Name & title */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="space-y-4"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              <span className="text-gradient">Sivaganesh</span>{" "}
              <span className="text-foreground">Harikrishnan</span>
            </h1>
            <p className="text-lg md:text-xl text-primary font-medium">
              B.Tech IT Student | Game Analyst | Web Developer
            </p>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Exploring Technology Through Code, Games, and Innovation
            </p>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex gap-4"
          >
            <Button
              size="lg"
              onClick={() => scrollTo("projects")}
              className="bg-primary hover:bg-primary/80 shadow-lg shadow-primary/25 transition-all hover:shadow-primary/40"
            >
              View Portfolio
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo("contact")}
              className="border-primary/50 text-primary hover:bg-primary/10"
            >
              Contact Me
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex gap-8 md:gap-12 mt-8"
          >
            {stats.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <Icon className="h-5 w-5 text-accent" />
                <span className="text-2xl font-bold text-foreground">{value}</span>
                <span className="text-xs text-muted-foreground">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
