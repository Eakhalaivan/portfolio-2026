import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, Clock, Calendar, Share2, Link as LinkIcon, ChevronRight } from 'lucide-react';
import { Twitter, Linkedin } from '../components/Icons';
import PageTransition from '../components/PageTransition';
import vertexImg from '../assets/vertex_bank.png';

const blogs = [
  {
    id: 1,
    title: "Vertex Banking Application — Redefining Digital Banking Efficiency",
    slug: "vertex-banking-application",
    excerpt: "The Vertex Banking Application is a modern, scalable digital banking platform engineered to streamline financial operations...",
    content: `## Introduction\n\nThe **Vertex Banking Application** is a modern, scalable digital banking platform engineered to streamline financial operations, enhance security, and deliver a seamless user experience. Built with a strong full-stack architecture, this system demonstrates how robust backend engineering and responsive frontend design converge to create a production-grade banking solution.\n\n---\n\n## Problem Statement\n\nTraditional banking systems often suffer from:\n\n* Fragmented user experiences\n* Weak API architecture\n* Limited scalability\n* Security vulnerabilities\n\nVertex was designed to eliminate these inefficiencies by introducing a clean, modular, and secure system.\n\n---\n\n## Core Features\n\n### 1. Secure Client Registration\n\n### 2. Authentication & Authorization\n\n### 3. Account Management\n\n### 4. RESTful API Design\n\n### 5. Dashboard & Data Insights\n\n---\n\n## Technical Architecture\n\n### Backend\n\n* Java + Spring Boot\n* MySQL for persistent storage\n\n### Frontend\n\n* React (Vite)\n* Tailwind CSS\n\n---\n\n## Security Implementation\n\n* Encrypted authentication tokens\n* Input validation at multiple layers\n\n---\n\n## Conclusion\n\nVertex is not just a project—it is a system designed with real-world constraints in mind.\n\nIf you're building serious backend systems, this is the standard: structured, secure, and scalable.`,
    date: "LATEST",
    readTime: "5 MIN",
    category: "Architecture",
    image: vertexImg,
    tags: ["Full Stack", "Spring Boot", "React", "Banking"]
  }
];

const BlogDetail = () => {
  const { id } = useParams();
  const post = blogs.find(b => b.slug === id) || blogs[0];
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <PageTransition>
      <motion.div 
        className="fixed top-20 left-0 right-0 h-1 bg-accent z-[10001] origin-left"
        style={{ scaleX }}
      />

      <div className="pt-32 px-6 max-w-[900px] mx-auto pb-24">
        <Link to="/blog" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors mb-12">
          <ArrowLeft className="w-4 h-4" /> Back to Archives
        </Link>

        <header className="mb-20">
          <div className="flex items-center gap-6 font-mono text-[10px] text-accent uppercase tracking-widest mb-6">
            <span className="bg-accent/10 px-2 py-1">{post.category}</span>
            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime} READ</span>
          </div>

          <h1 className="text-display-sm text-4xl md:text-6xl font-display font-bold leading-tight mb-12 uppercase italic">
            {post.title}
          </h1>

          <div className="aspect-video w-full border-thin border-border overflow-hidden mb-12">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover grayscale brightness-75 transition-all duration-1000 hover:grayscale-0" />
          </div>

          <p className="text-2xl text-text font-display font-medium leading-relaxed italic border-l-4 border-accent pl-10 mb-12">
            "{post.excerpt}"
          </p>
        </header>

        <article className="prose prose-invert prose-emerald max-w-none text-muted leading-relaxed font-body text-lg space-y-8">
          <p>{post.content}</p>
          
          <h2 className="text-3xl font-display font-bold text-text uppercase mt-16 mb-6">Technical Implementation</h2>
          <p>
            The brutalist philosophy extends beyond the visual layer into the repository itself. By avoiding unnecessary abstractions and prioritizing raw performance, we create artifacts that stand the test of time.
          </p>

          <div className="p-10 bg-surface border-thin border-border my-12">
            <h3 className="text-accent font-mono text-xs uppercase tracking-widest mb-4">Protocol: Hard-coded Content</h3>
            <pre className="bg-background p-6 font-mono text-xs overflow-x-auto text-accent/80">
{`const hardCodedProtocol = {
  type: 'static',
  reliability: 1.0,
  latency: 0
};`}
            </pre>
          </div>

          <p>
            This static approach ensures that the portfolio remains a permanent fixture of the digital landscape, independent of external database protocols or server-side transitions.
          </p>
        </article>

        {/* Share & Sidebar info */}
        <footer className="mt-20 pt-10 border-t-thin border-border flex flex-col md:flex-row justify-between items-center gap-10">
           <div className="flex gap-4">
              <button className="p-4 border border-border hover:border-accent transition-colors"><Twitter className="w-5 h-5" /></button>
              <button className="p-4 border border-border hover:border-accent transition-colors"><Linkedin className="w-5 h-5" /></button>
              <button className="p-4 border border-border hover:border-accent transition-colors"><Share2 className="w-5 h-5" /></button>
           </div>
           
           <div className="flex items-center gap-6">
              <div className="text-right">
                 <span className="block font-mono text-[10px] text-muted uppercase tracking-widest">Protocol Author</span>
                 <span className="block font-display font-bold uppercase">EAKHALAIVAN</span>
              </div>
              <div className="w-12 h-12 rounded-full border border-border overflow-hidden">
                 <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop" className="w-full h-full object-cover grayscale" />
              </div>
           </div>
        </footer>

        {/* Related Posts */}
        <div className="mt-32 pt-20 border-t-thin border-border">
          <h3 className="text-2xl font-display font-bold uppercase mb-12">Next Intelligence</h3>
          <Link to="/blog/brutalist-frontend" className="group flex justify-between items-center p-10 border-thin border-border hover:border-accent bg-surface transition-all">
             <div>
                <span className="font-mono text-[10px] text-accent uppercase tracking-[0.3em] mb-2 block">UP NEXT</span>
                <h4 className="text-3xl font-display font-bold uppercase">The Brutalist Approach to Frontend Engineering</h4>
             </div>
             <ChevronRight className="w-10 h-10 text-accent group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>
      </div>
    </PageTransition>
  );
};

export default BlogDetail;
