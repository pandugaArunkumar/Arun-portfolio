import { motion, useInView } from "framer-motion";
import { useRef } from "react";
const skills = [
    { name: "HTML/CSS", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "React", level: 80 },
    // { name: "Python", level: 85 },
    { name: "Java", level: 75 },
    { name: "MySQL", level: 80 },
    { name: "Git", level: 75 },
];
const technologies = [
    "HTML5", "CSS3", "JavaScript", "React", "Java",
    "MySQL", "MongoDB","Git", "GitHub",
    "VS Code"
];
const Skills = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    return (<section id="skills" className="py-24 px-6 bg-gradient-subtle">
      <div className="max-w-6xl mx-auto">
        <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            My <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Technologies and tools I've been working with
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }} className="space-y-6">
            <h3 className="text-2xl font-semibold font-display mb-6">Proficiency</h3>
            {skills.map((skill, index) => (<div key={skill.name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{skill.name}</span>
                  <span className="text-muted-foreground">{skill.level}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={isInView ? { width: `${skill.level}%` } : {}} transition={{ duration: 1, delay: 0.3 + index * 0.1 }} className="h-full bg-gradient-primary rounded-full"/>
                </div>
              </div>))}
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }}>
            <h3 className="text-2xl font-semibold font-display mb-6">Tech Stack</h3>
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech, index) => (<motion.span key={tech} initial={{ opacity: 0, scale: 0.8 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }} className="px-4 py-2 bg-card border border-border rounded-lg text-sm font-medium hover:border-primary/50 hover:bg-secondary transition-all duration-300 cursor-default">
                  {tech}
                </motion.span>))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>);
};
export default Skills;
