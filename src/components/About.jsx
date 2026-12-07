import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Palette, Rocket } from "lucide-react";
import profile2 from "@/assets/profile2.jpeg";
const highlights = [
    {
        icon: Code2,
        title: "Clean Code",
        description: "Writing maintainable, scalable code following best practices and modern standards.",
    },
    {
        icon: Palette,
        title: "UI/UX Focus",
        description: "Creating intuitive interfaces that delight users and drive engagement.",
    },
    {
        icon: Rocket,
        title: "Fast Learner",
        description: "Quickly adapting to new technologies and methodologies to stay current.",
    },
];
const About = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    return (<section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A recent graduate passionate about building digital experiences that matter.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }} className="space-y-6">
            <div className="flex justify-center lg:justify-start mb-6">
              <img src={profile2} alt="Panduga Arunkumar" className="w-48 h-48 md:w-64 md:h-64 rounded-2xl object-cover border-4 border-primary/20 shadow-xl"/>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a <span className="text-foreground font-medium">Computer Science graduate</span> with a passion for creating 
              elegant web solutions. My journey in tech began with curiosity about how things work on the 
              internet, and it has evolved into a deep love for development.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              During my studies, I've worked on various projects ranging from weather prediction apps to 
              full-stack e-commerce platforms. I'm proficient in <span className="text-foreground font-medium">Java, Python, React, and MySQL</span>, 
              always exploring new tools and frameworks.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              When I'm not coding, you'll find me exploring design trends, contributing to open-source 
              projects, or learning about emerging technologies.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }} className="grid gap-4">
            {highlights.map((item, index) => (<div key={item.title} className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors duration-300 card-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-gradient-primary">
                    <item.icon className="w-5 h-5 text-primary-foreground"/>
                  </div>
                  <div>
                    <h3 className="font-semibold font-display text-lg mb-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>
              </div>))}
          </motion.div>
        </div>
      </div>
    </section>);
};
export default About;
