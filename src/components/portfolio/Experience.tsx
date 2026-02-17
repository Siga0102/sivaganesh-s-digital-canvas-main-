import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Building2 } from "lucide-react";

const internships = [
  {
    role: "Full Stack Developer Intern",
    company: "Retech Solutions Pvt. Ltd.",
    project: "Online Counseling and Health Services using Django",
    description:
      "Developed a full-stack web application for online counseling and health services, gaining hands-on experience with Django, frontend integration, and database management.",
  },
  {
    role: "AWS Fundamentals Intern",
    company: "Aventro Technology",
    project: "Cloud Computing Fundamentals",
    description:
      "Gained practical exposure to AWS cloud concepts including EC2, S3, IAM, and foundational cloud architecture through collaborative, hands-on learning.",
  },
  {
    role: "AI for Entrepreneurs Intern",
    company: "Aventro Technology (Online)",
    project: "Applied AI & Prompt Engineering",
    description:
      "Explored AI tools, prompt engineering techniques, and applied AI concepts for entrepreneurial innovation and problem-solving.",
  },
];

const Experience = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          Experience & <span className="text-gradient">Internships</span>
        </motion.h2>

        <div className="max-w-3xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />

          <div className="space-y-10">
            {internships.map((item, i) => (
              <motion.div
                key={item.company}
                initial={{ x: 40, opacity: 0 }}
                animate={inView ? { x: 0, opacity: 1 } : {}}
                transition={{ delay: 0.3 + i * 0.2, duration: 0.5 }}
                className="relative pl-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-4 top-2 h-5 w-5 rounded-full border-2 border-primary bg-background flex items-center justify-center">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>

                <div className="rounded-lg border border-border bg-card p-5 glow-border-hover transition-all">
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="h-4 w-4 text-accent" />
                    <span className="text-sm font-medium text-accent">{item.company}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{item.role}</h3>
                  <p className="text-sm text-primary font-medium mb-2">{item.project}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
