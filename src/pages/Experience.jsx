import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Calendar, ExternalLink } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const experience = [
  {
    company: "FULL STACK DEVELOPER",
    role: "Full Stack Developer",
    period: "2 MONTHS",
    location: "Onsite",
    achievements: [
      "Developed high-availability Banking and HR Management systems using Java, Spring Boot, and React.",
      "Architected secure RESTful APIs and maintained database schemas in MySQL.",
      "Built stateless, theme-aware, and responsive frontend architectures using Tailwind CSS."
    ]
  }
];

const education = [
  {
    institution: "University",
    degree: "B.Sc. Mathematics",
    college: "Bishop Heber College",
    period: "GRADUATED 2025",
    location: "Tiruchirappalli"
  }
];

const ExperienceCard = ({ item, index }) => {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`relative flex items-center justify-between mb-20 w-full ${isEven ? 'flex-row' : 'flex-row-reverse'}`}
    >
      {/* Node */}
      <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-background z-10" />

      {/* Content */}
      <div className={`w-[45%] p-8 border-thin border-border bg-surface hover:border-accent transition-colors group relative overflow-hidden`}>
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-2xl font-display font-bold text-accent group-hover:translate-x-1 transition-transform">{item.company || item.institution}</h3>
            <p className="font-mono text-sm text-text uppercase tracking-widest mt-1">{item.role || item.degree}</p>
          </div>
          <span className="font-mono text-[10px] text-muted border border-border px-2 py-1">{item.period}</span>
        </div>
        
        <div className="flex items-center gap-4 text-xs text-muted mb-6 font-mono uppercase tracking-tighter">
          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {item.location}</span>
        </div>

        {item.achievements && (
          <ul className="space-y-3">
            {item.achievements.map((achievement, idx) => (
              <li key={idx} className="text-sm text-muted flex gap-2">
                <span className="text-accent">•</span>
                {achievement}
              </li>
            ))}
          </ul>
        )}

        <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <ExternalLink className="w-4 h-4 text-accent" />
        </div>
      </div>

      {/* Spacer for the other side */}
      <div className="w-[45%]" />
    </motion.div>
  );
};

const Experience = () => {
  const [activeTab, setActiveTab] = useState('work');

  return (
    <PageTransition>
      <div className="pt-32 px-6 max-w-[1400px] mx-auto pb-24">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
          <div>
            <h1 className="text-display-md mb-4 leading-none">Career<br />Timeline</h1>
            <p className="text-muted font-mono uppercase tracking-widest text-sm">Tracing the path of engineering excellence.</p>
          </div>

          <div className="flex border-thin border-border p-1 bg-surface">
            <button 
              onClick={() => setActiveTab('work')}
              className={`px-8 py-3 font-display font-bold uppercase text-xs transition-colors ${activeTab === 'work' ? 'bg-accent text-background' : 'hover:text-accent'}`}
            >
              Work Experience
            </button>
            <button 
              onClick={() => setActiveTab('education')}
              className={`px-8 py-3 font-display font-bold uppercase text-xs transition-colors ${activeTab === 'education' ? 'bg-accent text-background' : 'hover:text-accent'}`}
            >
              Education
            </button>
          </div>
        </div>

        {/* Timeline Line */}
        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[1px] h-full bg-border" />
          
          <div className="py-10">
            {(activeTab === 'work' ? experience : education).map((item, i) => (
              <ExperienceCard key={i} item={item} index={i} />
            ))}
          </div>
        </div>

        {/* Open to Work Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-20 p-12 border border-accent bg-accent/5 flex flex-col items-center text-center gap-6"
        >
          <div className="flex items-center gap-3">
             <span className="relative flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-accent"></span>
            </span>
            <span className="font-display font-bold uppercase tracking-widest text-accent text-xl">Open to Opportunities</span>
          </div>
          <p className="text-muted max-w-2xl font-mono text-sm leading-relaxed uppercase tracking-wider">
           I am seeking a Frontend or Full Stack Developer role where I can apply my skills in React, Java, and modern web technologies to build scalable and efficient applications.
          </p>
          <a href="/contact" className="px-10 py-4 bg-accent text-background font-display font-bold uppercase hover:scale-105 transition-transform">
            Get in Touch
          </a>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default Experience;
