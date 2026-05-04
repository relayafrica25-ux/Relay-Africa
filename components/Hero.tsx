import React from 'react';
import { ArrowRight, Blocks, Code2, Database, ShieldCheck, UserCheck, CheckCircle2, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { View } from '../types';

interface HeroProps {
  onBrowse: () => void;
  onApply: () => void;
}

const HeroAnimation = () => {
  return (
    <div className="relative mt-24 mb-10 sm:mt-32 w-full max-w-5xl mx-auto h-[450px] sm:h-[500px] flex items-center justify-center">
      {/* Deep Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-r from-relay-accent/10 via-relay-purple/10 to-relay-accent/10 blur-[100px] pointer-events-none rounded-full"></div>

      <div className="relative z-10 w-full flex flex-col md:flex-row items-center justify-center gap-8 lg:gap-16">
        
        {/* Terminal Window (Left) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md bg-[#0a0a12]/90 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative"
        >
          {/* Terminal Header */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
            </div>
            <div className="mx-auto text-[10px] font-mono text-gray-500 tracking-wider">relay-cli — ~</div>
          </div>
          
          {/* Terminal Body */}
          <div className="p-6 font-mono text-xs sm:text-sm text-gray-300 space-y-4">
            <div className="flex items-start gap-3">
              <span className="text-relay-accent mt-0.5">❯</span>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                className="overflow-hidden whitespace-nowrap text-white"
              >
                relay find --role "Senior React" --tz "GMT+1"
              </motion.div>
            </div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2 }}
              className="space-y-2 text-gray-400"
            >
              <div className="flex items-center gap-2">
                <Loader2 className="w-3 h-3 animate-spin text-relay-purple" />
                <span>Scanning network of 10,000+ talent...</span>
              </div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.5 }} className="flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3 text-relay-accent" />
                <span>Vetted top 3% candidates.</span>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4.5 }} className="flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3 text-relay-accent" />
                <span className="text-white font-medium">1 perfect match deployed to dashboard.</span>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Animated Connection Arrow (Desktop) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 5, duration: 0.5 }}
          className="hidden md:flex flex-col items-center justify-center relative"
        >
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-relay-accent to-transparent"></div>
          <div className="absolute w-8 h-8 rounded-full bg-relay-accent/20 border border-relay-accent/50 flex items-center justify-center shadow-[0_0_15px_rgba(0,255,157,0.4)]">
            <ArrowRight className="w-4 h-4 text-relay-accent" />
          </div>
        </motion.div>

        {/* Talent Card (Right) */}
        <motion.div 
          initial={{ opacity: 0, x: 50, filter: "blur(10px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ delay: 5.5, duration: 0.8, type: "spring" }}
          className="bg-white/[0.03] backdrop-blur-3xl border border-relay-accent/30 rounded-3xl p-6 w-[280px] shadow-[0_0_50px_rgba(0,255,157,0.15)] relative overflow-hidden group"
        >
           <div className="absolute top-0 right-0 p-4">
             <div className="px-2 py-1 rounded bg-relay-accent/10 text-relay-accent text-[9px] font-bold uppercase tracking-widest border border-relay-accent/20">99% Match</div>
           </div>

           <div className="flex gap-4 items-center mb-6 mt-4">
              <div className="w-16 h-16 rounded-full border-2 border-relay-accent/50 p-0.5 relative group-hover:scale-105 transition-transform">
                 <img src="https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=100&h=100&fit=crop" alt="Talent" className="w-full h-full object-cover rounded-full" />
                 <div className="absolute bottom-0 right-0 w-4 h-4 bg-relay-accent border-2 border-[#1c1c2e] rounded-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                 </div>
              </div>
              <div>
                <div className="text-base font-bold text-white mb-0.5">Chioma N.</div>
                <div className="text-[10px] text-gray-400 font-medium">Senior React Developer</div>
              </div>
           </div>
           
           <div className="space-y-4">
             <div>
               <div className="text-[9px] font-bold uppercase tracking-widest text-gray-500 mb-2">Verified Stack</div>
               <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-medium text-white flex items-center gap-1">
                      <Code2 className="w-3 h-3 text-relay-accent" /> React
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-medium text-white flex items-center gap-1">
                      <Database className="w-3 h-3 text-relay-accent" /> Node.js
                  </span>
               </div>
             </div>
             
             <div className="pt-4 border-t border-white/10 flex justify-between items-center">
               <div className="text-xs text-gray-400">Timezone</div>
               <div className="text-xs font-medium text-white">WAT (GMT+1)</div>
             </div>
           </div>
        </motion.div>

      </div>
    </div>
  );
};

const Hero: React.FC<HeroProps> = ({ onBrowse, onApply }) => {
  return (
    <div className="relative pt-32 pb-16 sm:pt-48 sm:pb-24 overflow-hidden">
      {/* Background Elements - Subtler for premium feel */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
          <div className="absolute top-20 right-0 w-96 h-96 bg-relay-purple/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-relay-accent/5 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center z-10">
        <div className="glass-pill mb-12 animate-fade-in-up flex items-center gap-3">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-relay-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-relay-accent"></span>
          </span>
          <span className="micro-label !text-[10px] !text-gray-300">Accepting new partners for Q1 2025</span>
        </div>

        <h1 className="text-6xl sm:text-7xl md:text-[90px] leading-[0.9] font-display font-light tracking-[-0.03em] mb-10 max-w-5xl mx-auto">
          Pre-Vetted <span className="accent-text font-normal">African Talent</span><br />
          for <span className="text-white font-normal">Fast-Growing Teams</span>
        </h1>

        <p className="mt-4 max-w-2xl text-xl text-gray-400 mb-12 leading-relaxed font-light">
          Hire world-class African talent in weeks, not months. 
          <span className="text-white font-medium"> 50-60% less than traditional rates. </span>
          Zero risk, fully compliant.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto items-center">
          <button 
            onClick={onBrowse}
            className="group relative flex items-center justify-center gap-3 bg-white text-black px-10 py-5 rounded-full text-sm font-semibold tracking-wide uppercase transition-all hover:bg-gray-100"
          >
            Browse Talent
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button 
            onClick={onApply}
            className="flex items-center justify-center gap-3 text-white border border-white/20 px-10 py-5 rounded-full text-sm font-medium hover:bg-white/5 transition-all backdrop-blur-md uppercase tracking-wide"
          >
            Apply as Talent
          </button>
        </div>

        <HeroAnimation />
      </div>
    </div>
  );
};

export default Hero;