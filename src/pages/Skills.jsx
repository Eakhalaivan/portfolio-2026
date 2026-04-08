import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Globe, Database, Settings, Terminal } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const skillCategories = [
  {
    id: 'frontend',
    name: 'Frontend',
    icon: <Globe className="w-5 h-5" />,
    skills: [
      { name: 'React', level: 95 },
      { name: 'HTML', level: 90 },
      { name: 'Tailwind CSS', level: 98 },
      { name: 'JavaScript', level: 75 }
    ]
  },
  {
    id: 'backend',
    name: 'Backend',
    icon: <Database className="w-5 h-5" />,
    skills: [
      { name: 'Java', level: 90 },
      { name: 'Spring Boot', level: 95 },
      { name: 'MySQL', level: 88 }
    ]
  },
  {
    id: 'devops',
    name: 'DevOps',
    icon: <Settings className="w-5 h-5" />,
    skills: [
      { name: 'CI/CD', level: 88 },
      { name: 'GitHub Actions', level: 90 }
    ]
  },
  {
    id: 'tools',
    name: 'Tools',
    icon: <Terminal className="w-5 h-5" />,
    skills: [
      { name: 'Git', level: 88 },
      { name: 'Postman', level: 80 }
    ]
  }
];

const SkillCard = ({ skill, index }) => {
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (skill.level / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -10, scale: 1.05 }}
      transition={{ delay: index * 0.05 }}
      className="p-8 border-thin border-border bg-surface flex flex-col items-center justify-center gap-6 relative group cursor-pointer"
    >
      {/* Proficiency Ring */}
      <div className="relative w-20 h-20">
        <svg className="w-full h-full -rotate-90">
          <circle 
            cx="40" cy="40" r={radius} 
            className="stroke-border fill-transparent stroke-[4]" 
          />
          <motion.circle 
            cx="40" cy="40" r={radius} 
            className="stroke-accent fill-transparent stroke-[4]" 
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold">
          {skill.level}%
        </div>
      </div>

      <div className="text-center">
        <h4 className="font-display font-medium text-lg uppercase mb-1">{skill.name}</h4>
        <div className="flex gap-1 justify-center">
          {[1,2,3,4,5].map(dot => (
            <div 
              key={dot} 
              className={`w-1 h-1 rounded-full ${dot <= Math.ceil(skill.level/20) ? 'bg-accent' : 'bg-muted'}`} 
            />
          ))}
        </div>
      </div>
      
      {/* Corner Accent */}
      <div className="absolute top-0 right-0 w-4 h-4 border-t-1 border-r-1 border-accent opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('frontend');

  return (
    <PageTransition>
      <div className="pt-32 px-6 max-w-[1400px] mx-auto pb-24">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-20">
          <div className="max-w-xl">
            <h1 className="text-display-md mb-6 leading-none">Technical<br />Stack.</h1>
            <p className="text-muted font-mono uppercase tracking-widest text-sm leading-relaxed">
              My expertise spans the entire development lifecycle, from visual architecture to cloud deployment protocols.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full lg:w-auto">
            {skillCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-3 px-6 py-4 border-thin transition-all font-display font-bold uppercase text-xs ${activeCategory === cat.id ? 'border-accent bg-accent text-background' : 'border-border hover:border-accent'}`}
              >
                {cat.icon}
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {skillCategories.find(c => c.id === activeCategory).skills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </div>

        {/* Currently Learning Section */}
        <section className="mt-32 pt-20 border-t-thin border-border">
          <h2 className="text-4xl font-display font-bold mb-12 uppercase italic text-muted">Currently Exploring</h2>
          <div className="flex flex-wrap gap-6">
            {['React', 'JavaScript', 'Spring Boot Architecture'].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                transition={{ delay: i * 0.1 }}
                className="px-8 py-4 border-thin border-border font-mono text-sm uppercase tracking-widest flex items-center gap-4 group hover:border-accent hover:bg-accent/5 cursor-pointer transition-colors"
              >
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                {item}
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Skills;
