import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { Link } from 'react-router-dom';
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

const BlogCard = ({ post, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group flex flex-col md:flex-row gap-8 py-12 border-b-thin border-border hover:bg-surface transition-colors px-6"
    >
      <div className="w-full md:w-1/3 aspect-video relative overflow-hidden border-thin border-border">
        <img 
          src={post.image} 
          alt={post.title}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
        />
        <div className="absolute top-4 left-4 font-mono text-[10px] bg-accent text-background px-2 py-1 uppercase font-bold">
          {post.category}
        </div>
      </div>
      
      <div className="flex-1 flex flex-col justify-center">
        <div className="flex items-center gap-4 text-muted font-mono text-[10px] uppercase mb-4">
          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
        </div>
        
        <h2 className="text-3xl font-display font-bold mb-4 group-hover:text-accent transition-colors leading-tight">
          {post.title}
        </h2>
        
        <p className="text-muted text-sm max-w-2xl mb-6 line-clamp-2 italic">
          "{post.excerpt}"
        </p>

        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {post.tags.map((tag, i) => (
              <span key={i} className="text-[10px] font-mono text-muted uppercase flex items-center gap-1">
                <Tag className="w-3 h-3" /> {tag}
              </span>
            ))}
          </div>
          
          <Link 
            to={`/blog/${post.slug}`}
            className="flex items-center gap-2 font-display font-bold text-sm uppercase tracking-widest text-accent group/link"
          >
            Read Protocol <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = blogs.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <PageTransition>
      <div className="pt-32 px-6 max-w-[1400px] mx-auto pb-24">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20">
          <div className="max-w-2xl">
            <h1 className="text-display-md mb-6 leading-none">The<br />Journal.</h1>
            <p className="text-muted font-mono uppercase tracking-widest text-sm leading-relaxed">
              Shared intelligence on engineering, architecture, and the brutalist digital philosophy.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input 
              type="text" 
              placeholder="SEARCH ARCHIVES..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface border-thin border-border py-4 pl-12 pr-6 font-mono text-xs uppercase tracking-widest focus:border-accent outline-none transition-colors"
            />
          </div>
        </div>

        {/* Featured Post (First one) */}
        {!searchQuery && blogs.length > 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-20"
          >
             <div className="relative h-[600px] border-thin border-border overflow-hidden">
                <img 
                  src={blogs[0].image} 
                  alt={blogs[0].title}
                  className="w-full h-full object-cover grayscale brightness-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                <div className="absolute bottom-0 left-0 p-12 max-w-3xl">
                   <span className="font-mono text-xs text-accent uppercase tracking-widest mb-4 block">Featured Intelligence</span>
                   <h2 className="text-display-sm text-4xl md:text-6xl mb-6">{blogs[0].title}</h2>
                   <Link 
                    to={`/blog/${blogs[0].slug}`}
                    className="inline-flex items-center gap-4 px-10 py-4 bg-accent text-background font-display font-bold uppercase transition-transform hover:scale-105"
                   >
                     Read Featured Article <ArrowRight className="w-5 h-5" />
                   </Link>
                </div>
             </div>
          </motion.div>
        )}

        <div className="flex flex-col">
          {filteredPosts.map((post, i) => (
            <BlogCard key={post.id} post={post} index={i} />
          ))}
          
          {filteredPosts.length === 0 && (
            <div className="py-20 text-center font-mono text-muted uppercase tracking-widest">
              No archives found matching the specified protocol.
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default Blog;
