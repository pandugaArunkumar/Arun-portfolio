import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Folder } from "lucide-react";
const projects = [
    {
        title: "Weather Prediction",
        description: "A weather forecasting application that provides real-time weather updates and predictions with an intuitive user interface.",
        tags: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com",
        live: "https://example.com",
    },
    {
        title: "Plant Disease Detection",
        description: "An AI-powered application that identifies plant diseases from images, helping farmers and gardeners protect their crops.",
        tags: ["HTML", "JavaScript", "Python"],
        github: "https://github.com/pandugaArunkumar/plant-disease-prediction",
        live: "https://github.com/pandugaArunkumar/plant-disease-prediction",
    },
    {
        title: "Event Booking & Management",
        description: "A comprehensive platform for creating, managing, and booking events with user authentication and database integration.",
        tags: ["HTML", "CSS", "JavaScript", "Python", "MySQL"],
        github: "https://github.com/pandugaArunkumar/event-booking-and-management",
        live: "https://github.com/pandugaArunkumar/event-booking-and-management",
    },
    {
        title: "Estore",
        description: "A full-featured e-commerce platform with product catalog, shopping cart, and secure checkout functionality.",
        tags: ["HTML", "CSS", "JavaScript", "Python", "SQL"],
        github: "https://github.com",
        live: "https://example.com",
    },
    {
        title: "Employee Management System",
        description: "A modern system for managing employee information, including recruitment, onboarding, and performance tracking.",
        tags: ["MongoDB","java", "Spring Boot", "thymeleaf","bootstrap"],
        github: "https://github.com/pandugaArunkumar/employee_management_system",
        live: "https://example.com",
    },
     
];
const Projects = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    return (<section id="projects" className="min-h-screen w-full px-8 py-24">
      <div className="max-w-6xl mx-auto">
        <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Some of the projects I've worked on during my learning journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (<motion.div key={project.title} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }} className="group p-6 bg-card border border-border rounded-xl hover:border-primary/50 transition-all duration-300 card-shadow flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <Folder className="w-10 h-10 text-primary"/>
                <div className="flex gap-3">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                    <Github className="w-5 h-5"/>
                  </a>
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                    <ExternalLink className="w-5 h-5"/>
                  </a>
                </div>
              </div>

              <h3 className="text-xl font-semibold font-display mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              <p className="text-muted-foreground text-sm mb-4 flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (<span key={tag} className="text-xs px-2 py-1 bg-secondary rounded text-muted-foreground">
                    {tag}
                  </span>))}
              </div>
            </motion.div>))}
        </div>
      </div>
    </section>);
};
export default Projects;
