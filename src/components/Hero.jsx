import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, Download } from "lucide-react";
import profile1 from "@/assets/profile1.jpeg";
const Hero = () => {
    return (<section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-glow"/>
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow delay-1000"/>
      </div>

      <div className="relative z-10 w-full text-center px-6">


        {/* Profile Photo */}
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="mb-8">
          <img src={profile1} alt="Panduga Arunkumar" className="w-32 h-32 md:w-40 md:h-40 rounded-full mx-auto object-cover border-4 border-primary/30 shadow-lg"/>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
          <span className="inline-block px-4 py-2 rounded-full bg-secondary text-primary text-sm font-medium mb-6">
            Available for opportunities
          </span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-5xl md:text-7xl font-bold font-display mb-6">
          Hi, I'm{" "}
          <span className="text-gradient">Panduga Arunkumar</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          A passionate developer crafting beautiful, user-centric web experiences with modern technologies.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="flex items-center justify-center gap-4 mb-12">
          <a href="https://github.com/pandugaArunkumar" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-secondary hover:bg-muted transition-colors duration-300 hover:glow-effect">
            <Github className="w-5 h-5"/>
          </a>
          <a href="https://www.linkedin.com/in/ak9010" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-secondary hover:bg-muted transition-colors duration-300 hover:glow-effect">
            <Linkedin className="w-5 h-5"/>
          </a>
          <a href="mailto:arunky9010@gmail.com" className="p-3 rounded-full bg-secondary hover:bg-muted transition-colors duration-300 hover:glow-effect">
            <Mail className="w-5 h-5"/>
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#projects" className="px-8 py-3 bg-gradient-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity duration-300 glow-effect">
            View My Work
          </a>
          <a href="/arunkumar's_resume.pdf" download className="px-8 py-3 border border-primary text-primary font-semibold rounded-lg hover:bg-primary/10 transition-colors duration-300 flex items-center gap-2">
            <Download className="w-5 h-5"/>
            Download Resume
          </a>
          <a href="#contact" className="px-8 py-3 border border-border text-foreground font-semibold rounded-lg hover:bg-secondary transition-colors duration-300">
            Get In Touch
          </a>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }} className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <a href="#about" className="animate-float block">
          <ArrowDown className="w-6 h-6 text-muted-foreground"/>
        </a>
      </motion.div>
    </section>);
};
export default Hero;
