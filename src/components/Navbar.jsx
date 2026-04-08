import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Projects', path: '/projects' },
  { name: 'Experience', path: '/experience' },
  { name: 'Skills', path: '/skills' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 w-full z-[10000] bg-background/80 backdrop-blur-md border-b-thin border-border">
      <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl font-bold tracking-tighter hover:text-accent transition-colors">
          PORTFOLIO <span className="text-accent"></span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="relative font-mono text-sm uppercase tracking-widest py-2 group"
            >
              <span className={`transition-colors duration-300 ${location.pathname === link.path ? 'text-accent' : 'text-text hover:text-accent'}`}>
                {link.name}
              </span>
              <motion.div
                className="absolute bottom-0 left-0 h-[1px] bg-accent"
                initial={{ width: 0 }}
                animate={{ width: location.pathname === link.path ? '100%' : 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.3 }}
              />
            </Link>
          ))}
          <ThemeToggle />
        </div>

        {/* Mobile Toggle Placeholder (Can be expanded later) */}
        <div className="md:hidden flex items-center gap-4">
          <ThemeToggle />
          <button className="p-2">
            <div className="w-6 h-0.5 bg-text mb-1.5" />
            <div className="w-6 h-0.5 bg-text" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
