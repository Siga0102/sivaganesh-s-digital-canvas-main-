import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code, Gamepad2, Server, MessageSquare } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const categories = [
  {
    icon: Code,
    title: "Programming",
    skills: [
      { name: "C", level: 75 },
      { name: "C++", level: 70 },
      { name: "Python", level: 80 },
      { name: "HTML & CSS", level: 85 },
    ],
  },
  {
    icon: Gamepad2,
    title: "Domains",
    skills: [
      { name: "Game Analytics", level: 78 },
      { name: "Web Development", level: 82 },
    ],
  },
  {
    icon: Server,
    title: "Technical",
    skills: [
      { name: "Full Stack (Django)", level: 75 },
      { name: "AWS Fundamentals", level: 65 },
      { name: "AI & Prompt Engineering", level: 70 },
    ],
  },
  {
    icon: MessageSquare,
    title: "Soft Skills",
    skills: [
      { name: "Communication", level: 90 },
      { name: "Team Interaction", level: 85 },
      { name: "Creative Thinking", level: 88 },
    ],
  },
];

const Skills = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          Skills & <span className="text-gradient">Expertise</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ y: 30, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.5 }}
              className="rounded-lg border border-border bg-card p-6 glow-border-hover transition-all"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="rounded-lg bg-primary/15 p-2">
                  <cat.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">{cat.title}</h3>
              </div>
              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">{skill.name}</span>
                      <span className="text-primary font-medium">{skill.level}%</span>
                    </div>
                    <Progress
                      value={inView ? skill.level : 0}
                      className="h-2 bg-muted [&>div]:bg-gradient-to-r [&>div]:from-primary [&>div]:to-accent [&>div]:transition-all [&>div]:duration-1000"
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
