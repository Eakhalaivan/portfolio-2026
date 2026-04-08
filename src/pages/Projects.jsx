import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowRight, Filter } from 'lucide-react';
import { Github } from '../components/Icons';
import PageTransition from '../components/PageTransition';
import { Link } from 'react-router-dom';
import vertexImg from '../assets/vertex_bank.png';
import hrImg from '../assets/hr_management.png';

const projects = [
  {
    id: 1,
    title: "VERTEX BANK",
    slug: "vertex-bank-application",
    description: "Digital banking system with multi-currency support and real-time tax calculation.",
    category: "Full Stack",
    image: vertexImg,
    tech: ["Java", "HTML", "CSS", "JavaScript", "Spring Boot", "React", "MySQL", "REST API"],
    github: "https://github.com/Eakhalaivan/VertexBankApplication",
    live: "https://vertex-bank-application.vercel.app/"
  },
  {
    id: 2,
    title: "HR MANAGEMENT",
    slug: "hr-management-system",
    description: "Administrative system for employee records, authentication, and operational tracking.",
    category: "Full Stack",
    image: hrImg,
    tech: ["Spring Boot", "React", "JWT", "Tailwind CSS"],
    github: "https://github.com/Eakhalaivan/HR-Mangement-System",
    live: "https://hr-mangement-system.vercel.app/"
  },
  {
    id: 3,
    title: "CODEAPP",
    slug: "codeapp-platform",
    description: "A collaborative code execution and learning platform.",
    category: "Full Stack",
    image: hrImg,
    tech: ["React", "Node.js", "Docker", "Tailwind CSS"],
    github: "https://github.com/Eakhalaivan/CodeApp",
    live: "#"
  },
  {
    id: 4,
    title: "AI RECRUITMENT",
    slug: "ai-recruitment-platform",
    description: "Automated candidate screening and talent matching system powered by AI.",
    category: "Full Stack",
    image: vertexImg,
    tech: ["React", "Python", "FastAPI", "MongoDB"],
    github: "https://github.com/Eakhalaivan/ai-recruitment-platform",
    live: "#"
  }
];

const categories = ['All', 'Frontend', 'Backend', 'Full Stack', 'Creative Coding', 'Open Source'];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.5 }}
      className={`group relative border-thin border-border bg-surface overflow-hidden ${index % 3 === 0 ? 'md:col-span-2 md:h-[600px]' : 'h-[400px]'}`}
    >
      <img 
        src={project.image} 
        alt={project.title}
        className="w-full h-full object-cover brightness-100 group-hover:scale-110 transition-all duration-700"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />

      <div className="absolute bottom-0 left-0 w-full p-10 flex flex-col justify-end gap-4 transform translate-y-4 group-hover:translate-y-0 transition-transform">
        <div className="flex justify-between items-end">
          <div>
             <span className="font-mono text-[10px] uppercase text-accent tracking-[0.3em] mb-2 block">{project.category}</span>
             <h3 className="text-3xl md:text-5xl font-display font-bold leading-none">{project.title}</h3>
          </div>
          <Link 
            to={`/projects/${project.slug}`}
            className="w-12 h-12 rounded-full border border-accent flex items-center justify-center text-accent hover:bg-accent hover:text-background transition-colors mb-2"
          >
            <ArrowRight className="w-6 h-6" />
          </Link>
        </div>
        
        <p className="text-muted text-sm max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          {project.description}
        </p>

        <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-mono text-xs uppercase hover:text-accent z-10"><Github className="w-4 h-4" /> Code</a>
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-mono text-xs uppercase hover:text-accent z-10"><ExternalLink className="w-4 h-4" /> Live</a>
        </div>
      </div>
      
      <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
         <div className="flex gap-2">
           {project.tech.map((t, i) => (
             <span key={i} className="text-[10px] font-mono border border-accent/30 bg-background/50 backdrop-blur-md px-2 py-1 uppercase text-accent">{t}</span>
           ))}
         </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <PageTransition>
      <div className="pt-32 px-6 max-w-[1400px] mx-auto pb-24">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <h1 className="text-display-md mb-6 leading-none">Engineering<br />Outcomes.</h1>
            <p className="text-muted font-mono uppercase tracking-widest text-sm leading-relaxed">
              Curated selection of technical solutions, architectural patterns, and creative experiments.
            </p>
          </div>

          <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-none w-full md:w-auto">
            <Filter className="w-4 h-4 text-muted hidden md:block" />
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`flex-shrink-0 font-mono text-[10px] uppercase tracking-widest px-4 py-2 border-thin transition-colors ${activeFilter === cat ? 'bg-accent text-background border-accent' : 'border-border hover:border-accent'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic CTA */}
        <div className="mt-32 p-20 border-thin border-border bg-surface text-center">
          <h2 className="text-4xl font-display font-bold mb-8 uppercase">Start a Project?</h2>
          <p className="text-muted max-w-xl mx-auto mb-10 font-mono text-sm leading-relaxed">
            I am currently accepting new commissions for 2026. If you have a complex engineering challenge, let's discuss the architecture.
          </p>
          <Link to="/contact" className="px-12 py-5 border border-accent text-accent font-display font-bold uppercase hover:bg-accent hover:text-background transition-all">
            Content Me
          </Link>
        </div>
      </div>
    </PageTransition>
  );
};

export default Projects;
