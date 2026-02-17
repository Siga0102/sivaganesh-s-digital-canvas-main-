import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Cpu, Car, Shield, Camera } from "lucide-react";

const projects = [
  {
    icon: Cpu,
    title: "IoT-Based Pesticide Sprayer",
    tech: ["ESP32-CAM", "GPS", "IoT", "Mobile App"],
    description:
      "Smart farming system using ESP32-CAM, GPS, and mobile app control to improve safety and reduce pesticide usage by up to 40%.",
    status: "completed" as const,
  },
  {
    icon: Car,
    title: "Adaptive Air Brake System",
    tech: ["Arduino", "Sensors", "Embedded"],
    description:
      "Arduino-based safety system monitoring air pressure and controlling engine speed to prevent brake failure in commercial vehicles.",
    status: "completed" as const,
  },
  {
    icon: Shield,
    title: "Malware Analysis Through Digital Forensics",
    tech: ["Kali Linux", "Forensics", "Security"],
    description:
      "Academic project using Kali Linux forensic tools to analyze malware, preserve evidence, and generate forensic reports.",
    status: "completed" as const,
  },
  {
    icon: Camera,
    title: "Threat Detection Using CCTV",
    tech: ["AI", "Computer Vision", "CCTV", "Python"],
    description:
      "AI-powered computer vision system for face detection and real-time alert generation to enhance public safety.",
    status: "in-progress" as const,
  },
];

const Projects = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          Projects & <span className="text-gradient">Research</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ y: 30, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.5 }}
              className="group rounded-lg border border-border bg-card p-6 glow-border-hover transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="rounded-lg bg-primary/15 p-2.5">
                  <project.icon className="h-6 w-6 text-primary" />
                </div>
                {project.status === "in-progress" && (
                  <Badge className="bg-accent/20 text-accent border-accent/30 hover:bg-accent/30">
                    In Progress
                  </Badge>
                )}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
