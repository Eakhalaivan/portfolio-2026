import React from 'react';
import { motion } from 'framer-motion';
import { Download, CheckCircle2, Zap, Target } from 'lucide-react';
import PageTransition from '../components/PageTransition';

// Real Assets
import profileImg from '../assets/profile.png';

const philosophy = [
  {
    title: "Brutalist UX",
    desc: "Precision over fluff. Every pixel must serve a purpose in the user journey.",
    icon: <Zap className="w-6 h-6" />
  },
  {
    title: "Stateless Arch",
    desc: "Building systems that don't just work today, but evolve with the product roadmap.",
    icon: <Target className="w-6 h-6" />
  },
  {
    title: "Atomic Design",
    desc: "Creating modular component libraries that ensure visual and functional consistency.",
    icon: <CheckCircle2 className="w-6 h-6" />
  }
];

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <PageTransition>
      <div className="pt-32 px-6 max-w-[1400px] mx-auto pb-24">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          {/* Real Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative h-[400px] md:h-[600px] max-h-[70vh] group overflow-hidden border-thin border-border bg-surface"
          >
            <div className="absolute inset-0 bg-accent/10 mix-blend-multiply z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <img
              src={profileImg}
              alt="Eakhalaivan Profile"
              className="w-full h-full object-cover brightness-100 transition-all duration-1000 group-hover:scale-105"
            />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h1 variants={itemVariants} className="text-display-md mb-8">Passionate &<br />Driven Developer.</motion.h1>
            <motion.p variants={itemVariants} className="text-xl text-text leading-relaxed mb-8 font-display font-medium italic">
              "Building scalable systems with a focus on integrity and high-performance logic."
            </motion.p>
            <motion.div variants={itemVariants} className="space-y-6 text-muted max-w-xl font-mono text-sm uppercase tracking-widest leading-loose">
              <p>
                I’m a Java backend developer with a strong foundation in core Java, database management, and web technologies. I focus on building scalable and efficient backend systems, with hands-on experience in developing real-world applications such as banking and HR management systems.
              </p>
              <p>
                I have worked with technologies like Java, Spring Boot, MySQL, and REST APIs, and I enjoy solving complex problems involving data handling and system design.
              </p>
              <p>
                I’m currently focused on strengthening my backend engineering skills and preparing for high-performance development roles, while expanding into modern technologies and scalable architectures.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-12 flex flex-wrap gap-4">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Eakhalaivan_Resume.pdf"
                className="flex items-center gap-3 px-10 py-5 bg-accent text-background font-display font-bold uppercase transition-all hover:pr-14 hover:scale-105 group"
              >
                Download Resume <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Philosophy Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-20 border-t-thin border-border">
          {philosophy.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="p-12 border-thin border-border bg-surface hover:border-accent transition-all duration-500 group"
            >
              <div className="text-accent mb-8 group-hover:scale-110 transition-transform origin-left">{item.icon}</div>
              <h3 className="text-2xl mb-4 font-display font-bold uppercase">{item.title}</h3>
              <p className="text-muted text-xs font-mono uppercase tracking-widest leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Tools Section */}
        <section className="py-24 border-t-thin border-border mt-20">
          <h2 className="text-display-md mb-16">The Arsenal</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 text-center font-mono uppercase tracking-[0.2em] text-[10px]">
            {['VS Code', 'Git', 'Docker', 'Postman', 'Vite', 'React', 'Node'].map((tool, i) => (
              <motion.div
                key={tool}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(232, 255, 71, 0.1)', borderColor: '#e8ff47' }}
                className="py-12 border-thin border-border bg-surface transition-colors cursor-default"
              >
                {tool}
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes glitch-line {
          0% { top: 0; opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .animate-glitch-line {
          animation: glitch-line 2s infinite linear;
        }
        .animate-glitch-line-delayed {
          animation: glitch-line 2s infinite linear 1s;
        }
      ` }} />
    </PageTransition>
  );
};

export default About;
