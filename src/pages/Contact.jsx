import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Send, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { Github, Linkedin, Twitter } from '../components/Icons';
import PageTransition from '../components/PageTransition';
import toast from 'react-hot-toast';

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  budget: z.string().optional()
});

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = async (data) => {
    // Purely local simulation for static frontend
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Static Transmission Logged:', data);
    setIsSubmitted(true);
    toast.success("Static Protocol Logged Successfully.");
  };

  return (
    <PageTransition>
      <div className="pt-32 px-6 max-w-[1400px] mx-auto pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-display-md mb-8 leading-none">Initiate<br />Contact.</h1>
            <p className="text-muted font-mono uppercase tracking-widest text-sm mb-12 max-w-md leading-relaxed">
             Static Frontend Architecture. No backend integration. All interactions are simulated and logged locally in the browser console
            </p>

            <div className="space-y-10">
              <div className="flex gap-6 items-start group">
                <div className="p-4 border border-border group-hover:border-accent transition-colors">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase text-muted tracking-widest block mb-1">Direct Protocol</span>
                  <a href="mailto:eakhalaivanp@gmail.com" className="text-xl font-display font-medium hover:text-accent transition-colors">eakhalaivanp@gmail.com</a>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="p-4 border border-border group-hover:border-accent transition-colors">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase text-muted tracking-widest block mb-1">Location</span>
                  <span className="text-xl font-display font-medium">Chennai,Tamil Nadu, India</span>
                </div>
              </div>
            </div>

            <div className="mt-20">
              <span className="font-mono text-[10px] uppercase text-muted tracking-widest block mb-6">Digital Footprint</span>
              <div className="flex gap-6">
                {[
                  { icon: <Github />, label: 'GH', url: 'https://github.com/Eakhalaivan' },
                  { icon: <Linkedin />, label: 'LN', url: 'https://www.linkedin.com/in/eakhalaivan-p-220979378' }
                ].map((social, i) => (
                  <motion.a 
                    key={i}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -5, color: '#e8ff47' }}
                    className="flex flex-col items-center gap-2 font-mono text-[10px] uppercase group"
                  >
                    <div className="p-4 border border-border group-hover:border-accent transition-colors">
                      {social.icon}
                    </div>
                    {social.label}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-surface border-thin border-border p-10 md:p-16 relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-8 relative z-10"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="font-mono text-[10px] uppercase tracking-widest text-muted">Identification</label>
                      <input 
                        {...register('name')}
                        placeholder="NAME / CORPORATE ID"
                        className={`w-full bg-background border-thin ${errors.name ? 'border-accent2' : 'border-border'} py-4 px-6 font-mono text-xs outline-none focus:border-accent transition-colors`}
                      />
                      {errors.name && <span className="text-[10px] font-mono text-accent2 uppercase">{errors.name.message}</span>}
                    </div>
                    <div className="space-y-2">
                      <label className="font-mono text-[10px] uppercase tracking-widest text-muted">Communication Terminal</label>
                      <input 
                        {...register('email')}
                        placeholder="EMAIL ADDRESS"
                        className={`w-full bg-background border-thin ${errors.email ? 'border-accent2' : 'border-border'} py-4 px-6 font-mono text-xs outline-none focus:border-accent transition-colors`}
                      />
                      {errors.email && <span className="text-[10px] font-mono text-accent2 uppercase">{errors.email.message}</span>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-muted">Inquiry Type</label>
                    <select 
                      {...register('subject')}
                      className={`w-full bg-background border-thin ${errors.subject ? 'border-accent2' : 'border-border'} py-4 px-6 font-mono text-xs outline-none focus:border-accent transition-colors appearance-none`}
                    >
                      <option value="">SELECT SUBJECT...</option>
                      <option value="project">NEW PROJECT ARCHITECTURE</option>
                      <option value="consult">TECHNICAL CONSULTATION</option>
                      <option value="hiring">TALENT ACQUISITION</option>
                      <option value="other">OTHER ENQUIRY</option>
                    </select>
                    {errors.subject && <span className="text-[10px] font-mono text-accent2 uppercase">{errors.subject.message}</span>}
                  </div>

                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-muted">Brief Description</label>
                    <textarea 
                      {...register('message')}
                      rows="5"
                      placeholder="DESCRIBE THE OBJECTIVE..."
                      className={`w-full bg-background border-thin ${errors.message ? 'border-accent2' : 'border-border'} py-4 px-6 font-mono text-xs outline-none focus:border-accent transition-colors resize-none`}
                    />
                    {errors.message && <span className="text-[10px] font-mono text-accent2 uppercase">{errors.message.message}</span>}
                  </div>

                  <button 
                    disabled={isSubmitting}
                    className="w-full py-5 bg-accent text-background font-display font-bold uppercase flex items-center justify-center gap-3 disabled:opacity-50 group hover:pr-8 transition-all"
                  >
                    {isSubmitting ? "LOGGING..." : (
                      <>
                        Submit <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full text-center space-y-6"
                >
                  <CheckCircle2 className="w-24 h-24 text-accent animate-bounce" />
                  <h2 className="text-4xl font-display font-bold uppercase">Static Log Captured</h2>
                  <p className="text-muted font-mono text-sm max-w-sm">
                    Transmission complete. The protocol has been simulated successfully for this static build.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-8 font-mono text-xs uppercase text-accent underline underline-offset-4"
                  >
                    Request Another Simulation
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Contact;
