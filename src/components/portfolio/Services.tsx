import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Gamepad2, Globe } from "lucide-react";

const services = [
  {
    icon: Gamepad2,
    title: "Game Analytics",
    description:
      "Analytical insights for gaming performance, strategy optimization, and player behavior understanding, driven by hands-on gaming experience and data-driven thinking.",
  },
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Modern, responsive, and functional websites using HTML, CSS, Python (Django), with a focus on learning-driven innovation and clean design.",
  },
];

const Services = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          My <span className="text-gradient">Services</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ y: 30, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.3 + i * 0.2, duration: 0.5 }}
              className="group rounded-lg border border-border bg-card p-8 text-center glow-border-hover transition-all hover:border-primary/50"
            >
              <div className="mx-auto mb-5 w-fit rounded-full bg-primary/15 p-4 group-hover:bg-primary/25 transition-colors">
                <service.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
