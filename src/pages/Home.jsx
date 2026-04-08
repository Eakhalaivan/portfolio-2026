import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Terminal, Stars, Coffee, Code2, ExternalLink } from 'lucide-react';
import { Github } from '../components/Icons';
import vertexImg from '../assets/vertex_bank.png';
import hrImg from '../assets/hr_management.png';
import PageTransition from '../components/PageTransition';
import { Link } from 'react-router-dom';

const Typewriter = ({ roles }) => {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const period = 2000;
  const [delta, setDelta] = useState(200);

  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, delta);

    return () => clearInterval(ticker);
  }, [text, isDeleting, delta]);

  const tick = () => {
    let i = index % roles.length;
    let fullText = roles[i];
    let updatedText = isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setDelta(period); // Pause at end
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setIndex(index + 1);
      setDelta(200); // Reset before typing new word
    } else if (!isDeleting) {
      setDelta(150 - Math.random() * 50); // Normal typing speed
    } else if (isDeleting) {
      setDelta(30); // Fast backward speed
    }
  };

  return <span className="text-accent underline decoration-accent/30">{text}<span className="animate-pulse">|</span></span>;
};

const projects = [
  {
    id: 1,
    title: "VERTEX BANK",
    slug: "vertex-bank-application",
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
    category: "Full Stack",
    image: vertexImg,
    tech: ["React", "Python", "FastAPI", "MongoDB"],
    github: "https://github.com/Eakhalaivan/ai-recruitment-platform",
    live: "#"
  }

];

const stats = [
  { label: "Technical Proficiency", value: "98", suffix: "%" },
  { label: "Systems Engineered", value: "12", suffix: "+" },
  { label: "Code Coverage", value: "85", suffix: "%" },
  { label: "Reliability", value: "99.9", suffix: "" },
];

const skills = [
  "Java", "Spring Boot", "React", "MySQL", "JavaScript", 
  "Tailwind CSS", "REST APIs", "Microservices", "Postman", "Git", "Maven"
];

const Home = () => {
  const roles = ["Backend Developer", "Full Stack Developer", "API Architect", "Open Source Builder"];
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center px-6 overflow-hidden">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute inset-0" style={{ 
            backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
            backgroundSize: '80px 80px'
          }} />
        </div>

        <motion.div 
          className="relative z-10 max-w-[1400px] mx-auto w-full"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 variants={itemVariants} className="text-display-lg mb-8">
            EAKHALAIVAN <br /> 
            <span className="text-outline">BUILDING </span> THE <br />
            <Typewriter roles={roles} />
          </motion.h1>

          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-12">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-muted">Stateless Engineering & Brutalist Design Protocol</span>
          </motion.div>

          <motion.p variants={itemVariants} className="font-mono text-muted uppercase tracking-[0.3em] text-sm max-w-2xl mb-12 leading-loose">
            High-Performance / Minimalist Logic / Editorial Aesthetics / Brutalist Engineering.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-6">
            <Link to="/projects" className="group relative px-10 py-5 bg-accent text-background font-display font-bold uppercase transition-all hover:pr-14">
              Explore Work
              <ArrowRight className="absolute right-5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all" />
            </Link>
            <Link to="/contact" className="px-10 py-5 border border-border hover:border-accent transition-colors font-display font-bold uppercase">
              content Me
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted">Scroll</span>
          <div className="w-[1px] h-10 bg-border relative overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 w-full h-full bg-accent"
              animate={{ top: ['-100%', '100%'] }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            />
          </div>
        </motion.div>
      </section>

      {/* Marquee Section */}
      <section className="py-20 border-y-thin border-border overflow-hidden bg-surface">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...skills, ...skills].map((skill, i) => (
            <span key={i} className="text-4xl md:text-6xl font-display font-bold mx-10 text-muted hover:text-accent transition-colors">
              {skill} <span className="text-border mx-4">/</span>
            </span>
          ))}
        </div>
      </section>

      {/* Stats Row */}
      <section className="py-24 px-6 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="flex flex-col gap-2 border-l-1 border-border pl-8"
            >
              <span className="text-5xl font-display font-bold text-accent">
                {stat.value}{stat.suffix}
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 px-6 border-t-thin border-border">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <h2 className="text-display-md">Featured Artifacts</h2>
            <Link to="/projects" className="font-mono text-sm uppercase text-accent hover:underline flex items-center gap-2 mb-2">
              Archives <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -10 }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
                className="group relative h-[500px] border-thin border-border overflow-hidden cursor-pointer bg-surface"
              >
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover brightness-100 group-hover:scale-105 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-80" />
                
                <div className="absolute bottom-0 left-0 w-full p-10 flex flex-col justify-end gap-4 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="font-mono text-[10px] uppercase text-accent tracking-[0.3em]">{project.category}</span>
                  <h3 className="text-4xl font-display font-bold leading-none">{project.title}</h3>
                  <div className="flex justify-between items-end">
                    <div className="flex gap-2 flex-wrap max-w-[70%]">
                      {project.tech.map((t, idx) => (
                        <span key={idx} className="text-[10px] font-mono border border-border px-2 py-1 uppercase">{t}</span>
                      ))}
                    </div>
                    <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent z-10"><Github className="w-5 h-5" /></a>
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="hover:text-accent z-10"><ExternalLink className="w-5 h-5" /></a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Callout */}
      <section className="py-32 px-6 max-w-[1400px] mx-auto text-center border-t-thin border-border">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <Code2 className="w-16 h-16 text-accent mx-auto mb-10 opacity-40 shrink-0" />
          <p className="font-mono text-muted uppercase tracking-[0.3em] text-sm max-w-2xl mx-auto leading-loose">
            High-Performance / Minimalist Logic / Editorial Aesthetics / Brutalist Engineering.
          </p>
        </motion.div>
      </section>
    </PageTransition>
  );
};

export default Home;
