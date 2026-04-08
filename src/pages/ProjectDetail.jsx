import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, ChevronRight } from 'lucide-react';
import { Github } from '../components/Icons';
import PageTransition from '../components/PageTransition';
import vertexImg from '../assets/vertex_bank.png';
import hrImg from '../assets/hr_management.png';

const projects = [
  {
    id: 1,
    title: "VERTEX BANK",
    slug: "vertex-bank-application",
    description: "Digital banking system with multi-currency support and real-time tax calculation.",
    longDescription: "A sophisticated full-stack banking protocol built to handle multi-currency transactions (USD, EUR, JPY) with automated conversion and local tax logic. The architecture features a stateless React frontend and a robust Spring Boot backend, ensuring high reliability for financial operations.",
    category: "Full Stack",
    image: vertexImg,
    tech: ["Java", "HTML", "CSS", "JavaScript", "Spring Boot", "React", "MySQL", "REST API"],
    problem: "Handling multi-currency conversions and tax calculations in real-time without introducing processing delays.",
    solution: "Implemented a dedicated currency conversion engine with sub-100ms response times and a relational database for secure transaction logging.",
    github: "https://github.com/Eakhalaivan/VertexBankApplication",
    live: "https://vertex-bank-application.vercel.app/"
  },
  {
    id: 2,
    title: "HR MANAGEMENT",
    slug: "hr-management-system",
    description: "Administrative system for employee records, authentication, and operational tracking.",
    longDescription: "A comprehensive solution for corporate HR operations. Optimized for scalability, this system handles employee lifecycle management, secure authentication protocols, and administrative tracking through an intuitive, editorial-inspired interface.",
    category: "Full Stack",
    image: hrImg,
    tech: ["Spring Boot", "React", "JWT", "Tailwind CSS"],
    problem: "Managing complex employee hierarchies and secure access control in a distributed corporate environment.",
    solution: "Developed a granular Role-Based Access Control (RBAC) system and localized data management features for rapid record retrieval.",
    github: "https://github.com/Eakhalaivan/HR-Mangement-System",
    live: "https://hr-mangement-system.vercel.app/"
  },
  {
    id: 3,
    title: "CODEAPP",
    slug: "codeapp-platform",
    description: "A collaborative code execution and learning platform.",
    longDescription: "An interactive coding environment built to facilitate real-time code execution, algorithm practice, and collaborative pair programming sessions.",
    category: "Full Stack",
    image: hrImg,
    tech: ["React", "Node.js", "Docker", "Tailwind CSS"],
    problem: "Providing a secure sandbox environment for isolated code execution without server latency.",
    solution: "Engineered isolated Docker containers for secure evaluations and a responsive React interface for seamless user interaction.",
    github: "https://github.com/Eakhalaivan/CodeApp",
    live: "#"
  },
  {
    id: 4,
    title: "AI RECRUITMENT",
    slug: "ai-recruitment-platform",
    description: "Automated candidate screening and talent matching system powered by AI.",
    longDescription: "A cutting-edge recruitment platform that leverages artificial intelligence to parse resumes, match candidate profiles with job requirements, and streamline the HR pipeline.",
    category: "Full Stack",
    image: vertexImg,
    tech: ["React", "Python", "FastAPI", "MongoDB"],
    problem: "Manual screening of thousands of resumes leads to severe bottlenecks in the talent acquisition flow.",
    solution: "Integrated a custom NLP extraction engine to automate parsing and implemented a matching algorithm directly into the backend.",
    github: "https://github.com/Eakhalaivan/ai-recruitment-platform",
    live: "#"
  }
];

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find(p => p.slug === id) || projects[0];

  return (
    <PageTransition>
      <div className="pt-32 px-6 max-w-[1400px] mx-auto pb-24">
        <Link to="/projects" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors mb-12">
          <ArrowLeft className="w-4 h-4" /> Back to Archives
        </Link>

        <header className="mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-mono text-xs text-accent uppercase tracking-[0.4em] mb-4 block"
          >
            {project.category}
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-display-md leading-none mb-8"
          >
            {project.title}
          </motion.h1>
          
          <div className="flex flex-wrap gap-4 mb-12">
            {project.tech.map((t, i) => (
              <span key={i} className="px-4 py-2 border border-border font-mono text-[10px] uppercase tracking-widest text-muted">
                {t}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <p className="text-xl text-muted leading-relaxed font-display italic">
              "{project.description}"
            </p>
            <div className="flex gap-6">
               <a href="#" className="flex-1 py-5 bg-accent text-background font-display font-bold uppercase flex items-center justify-center gap-3 hover:scale-105 transition-transform">
                 Live Demo <ExternalLink className="w-5 h-5" />
               </a>
               <a href="#" className="flex-1 py-5 border border-border text-text font-display font-bold uppercase flex items-center justify-center gap-3 hover:border-accent transition-colors">
                 Source <Github className="w-5 h-5" />
               </a>
            </div>
          </div>
        </header>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="aspect-video w-full border-thin border-border overflow-hidden mb-20"
        >
          <img src={project.image} alt={project.title} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
        </motion.div>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-20 py-20 border-t-thin border-border">
          <div className="md:col-span-2 space-y-12">
            <div>
              <h2 className="text-2xl font-display font-bold uppercase mb-6 flex items-center gap-3">
                <div className="w-8 h-[1px] bg-accent" /> OVERVIEW
              </h2>
              <p className="text-muted leading-relaxed uppercase tracking-wide text-sm font-mono">
                {project.longDescription}
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold uppercase mb-6 flex items-center gap-3">
                <div className="w-8 h-[1px] bg-accent" /> THE PROBLEM
              </h2>
              <p className="text-muted leading-relaxed uppercase tracking-wide text-sm font-mono">
                {project.problem}
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold uppercase mb-6 flex items-center gap-3">
                <div className="w-8 h-[1px] bg-accent" /> THE SOLUTION
              </h2>
              <p className="text-muted leading-relaxed uppercase tracking-wide text-sm font-mono">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="space-y-12">
            <div>
              <h3 className="font-mono text-xs uppercase text-accent mb-4 tracking-widest">CREDITS</h3>
              <ul className="text-xs font-mono uppercase space-y-2 text-muted">
                <li>Design: Eakhalaivan</li>
                <li>Frontend: Eakhalaivan</li>
                <li>Backend: Static Protocol</li>
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase text-accent mb-4 tracking-widest">METRICS</h3>
              <ul className="text-xs font-mono uppercase space-y-2 text-muted">
                <li>Performance: 98/100</li>
                <li>Accessibility: 100/100</li>
                <li>Unit Coverage: 85%</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Navigation Footer */}
        <div className="mt-20 pt-20 border-t-thin border-border flex justify-between items-center">
           <Link to="/projects" className="text-muted hover:text-accent font-mono text-xs uppercase">All Projects</Link>
           {/* Hard-coded logic for next project */}
           <Link to="/projects/symbio-arch" className="group flex items-center gap-4 text-right">
              <span>
                <span className="block font-mono text-[10px] text-muted uppercase">Next Project</span>
                <span className="block font-display font-bold text-2xl uppercase">SYMBIO ARCH</span>
              </span>
              <ChevronRight className="w-8 h-8 text-accent group-hover:translate-x-2 transition-transform" />
           </Link>
        </div>
      </div>
    </PageTransition>
  );
};

export default ProjectDetail;
