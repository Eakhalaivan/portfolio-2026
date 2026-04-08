import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Github, Twitter, Linkedin } from './Icons';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t-thin border-border mt-20 pt-20 pb-10 px-6">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="text-display-md mb-8 leading-none">Let's build<br />something great.</h2>
            <a 
              href="mailto:eakhalaivanp@gmail.com" 
              className="text-xl md:text-4xl font-display hover:text-accent transition-colors underline decoration-1 underline-offset-8"
            >
              eakhalaivanp@gmail.com
            </a>
          </div>
          
          <div className="flex flex-col justify-end items-start md:items-end gap-6 text-mono uppercase tracking-widest text-sm">
            <div className="flex gap-8">
              <a href="https://github.com/Eakhalaivan" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-accent transition-colors group">
                GitHub <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a href="https://www.linkedin.com/in/eakhalaivan-p-220979378" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-accent transition-colors group">
                LinkedIn <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
            <p className="text-muted">Chennai , Tamil Nadu, India</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-t-thin border-border pt-10 text-mono text-xs text-muted uppercase tracking-[0.2em]">
          <p>© {currentYear} eakhalaivan — all rights reserved.</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-text">Privacy Policy</a>
            <a href="#" className="hover:text-text">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
