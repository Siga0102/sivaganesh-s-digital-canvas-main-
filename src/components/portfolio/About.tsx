import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap } from "lucide-react";

const education = [
  {
    title: "Ramakrishna Mission Vidyalaya Matric HSS",
    location: "Villupuram",
    year: "2023",
    detail: "Higher Secondary — 62.3%",
  },
  {
    title: "B.Tech Information Technology",
    location: "IFET College of Engineering, Villupuram",
    year: "2024–Present",
    detail: "Pre-Final Year — CGPA: 7.6",
  },
];

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            I'm a passionate B.Tech Information Technology student at IFET College of Engineering with a deep
            interest in game analytics, web development, cloud computing, and AI. I thrive on turning innovative
            ideas into real-world solutions through code and creative problem-solving. With hands-on internship
            experience and ongoing research, I'm constantly pushing my boundaries to learn and grow as a
            technologist.
          </p>
        </motion.div>

        {/* Education Timeline */}
        <div className="max-w-2xl mx-auto space-y-8">
          {education.map((edu, i) => (
            <motion.div
              key={edu.title}
              initial={{ x: i % 2 === 0 ? -40 : 40, opacity: 0 }}
              animate={inView ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: 0.3 + i * 0.2, duration: 0.5 }}
              className="flex gap-4 items-start"
            >
              <div className="flex-shrink-0 mt-1 rounded-full bg-primary/20 p-2">
                <GraduationCap className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1 rounded-lg border border-border bg-card p-4 glow-border-hover transition-all">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-foreground">{edu.title}</h3>
                  <span className="text-xs text-primary font-medium">{edu.year}</span>
                </div>
                <p className="text-sm text-muted-foreground">{edu.location}</p>
                <p className="text-sm text-accent font-medium mt-1">{edu.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
