import React from 'react';
import { ArrowRight, Check, X, ShieldAlert, BadgeCheck, FileText } from 'lucide-react';
import { View } from '../types';

interface TransparencyPromiseProps {
  onNavigateToPricing: () => void;
}

const TransparencyPromise: React.FC<TransparencyPromiseProps> = ({ onNavigateToPricing }) => {
  return (
    <section className="relative py-32 px-4 overflow-hidden bg-[#0a0a12] border-t border-white/5">
      {/* Decorative futuristic elements for light theme */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-10 right-10 w-64 h-64 bg-relay-accent/5 rounded-full blur-[100px]"></div>
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-relay-purple/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <div className="micro-label mb-6 text-relay-accent">
          The Transparency Promise
        </div>
        
        <h2 className="text-4xl md:text-6xl font-display font-light text-white mb-6 leading-tight">
          The First Fully <span className="accent-text font-medium">Transparent</span> Talent Platform
        </h2>
        
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-20 font-light">
          See exactly what you pay—and what your talent earns. No hidden fees. No surprises.
        </p>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          
          {/* LEFT BOX: OTHER PLATFORMS */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-white/5 rounded-3xl blur opacity-25"></div>
            <div className="relative h-full bg-[#13131f] border border-white/10 rounded-3xl p-10 flex flex-col grayscale group-hover:grayscale-0 transition-all duration-500">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                  <ShieldAlert className="w-4 h-4 text-gray-400" />
                </div>
                <h3 className="text-xl font-medium text-gray-300">Other Platforms</h3>
              </div>

              <div className="bg-[#0a0a12] border border-white/5 rounded-2xl p-8 mb-10 text-left">
                <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-6">
                  <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest">Monthly Invoice</span>
                  <span className="text-[10px] font-mono text-gray-600">#INV-00129</span>
                </div>
                <div className="flex justify-between items-end">
                  <div className="space-y-2">
                    <p className="text-sm text-gray-500 font-light">Amount Due</p>
                    <p className="text-4xl font-display font-light text-white">$8,333<span className="text-sm text-gray-600">/mo</span></p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-left flex-grow">
                <div className="flex items-start gap-4 p-5 bg-[#0a0a12]/50 rounded-xl border border-dashed border-red-500/20">
                  <X className="w-4 h-4 text-red-500 mt-0.5" />
                  <p className="text-gray-400 text-sm font-light leading-relaxed">
                    Client has no idea what the talent actually earns from the payment.
                  </p>
                </div>
                <div className="flex items-start gap-4 p-5 bg-[#0a0a12]/50 rounded-xl border border-dashed border-red-500/20">
                  <X className="w-4 h-4 text-red-500 mt-0.5" />
                  <p className="text-gray-400 text-sm font-light leading-relaxed">
                    Hidden markup often as high as 40-50%.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT BOX: RELAY */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-relay-accent/20 to-relay-purple/20 rounded-3xl blur opacity-30 animate-pulse"></div>
            <div className="relative h-full bg-[#13131f] rounded-3xl p-10 border border-relay-accent/30 shadow-2xl flex flex-col">
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-relay-accent/10 flex items-center justify-center border border-relay-accent/30">
                    <BadgeCheck className="w-5 h-5 text-relay-accent" />
                  </div>
                  <h3 className="text-xl font-medium text-white">Relay <span className="text-relay-accent text-sm font-light font-display opacity-80">(Scale Tier)</span></h3>
                </div>
              </div>

              <div className="bg-[#0a0a12] border border-relay-accent/20 rounded-2xl p-8 mb-10 text-left relative overflow-hidden">
                <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-6">
                  <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest">Monthly Invoice</span>
                  <span className="text-[10px] font-mono text-relay-accent">#REL-2025-309</span>
                </div>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 font-light">Engineer</span>
                    <span className="text-gray-300 font-medium">Ademola Okonkwo</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 font-light">Base Salary</span>
                    <span className="text-gray-300 font-mono">$5,000.00</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 font-light">Relay Fee (25%)</span>
                    <span className="text-gray-300 font-mono">$1,250.00</span>
                  </div>
                </div>

                <div className="pt-6 border-t border-dashed border-white/10 flex justify-between items-end">
                  <span className="text-sm font-light text-gray-400">Total Due</span>
                  <span className="text-4xl font-display font-light text-relay-accent">$6,250.00</span>
                </div>
              </div>

              <div className="space-y-5 text-left flex-grow">
                <FeatureRow text="Transparent breakdown" />
                <FeatureRow text="You see what talent earns" />
                <FeatureRow text="Fair 25% fee (vs 40-50% hidden)" />
              </div>
            </div>
          </div>

        </div>

        <div className="mt-20">
          <button 
            onClick={onNavigateToPricing}
            className="inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-full text-xs font-semibold uppercase tracking-wide hover:bg-gray-200 transition-all shadow-xl"
          >
            See Full Pricing Breakdown
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

const FeatureRow: React.FC<{ text: string }> = ({ text }) => (
  <div className="flex items-center gap-4">
    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-relay-accent/10 flex items-center justify-center border border-relay-accent/30">
      <Check className="w-3 h-3 text-relay-accent" />
    </div>
    <span className="text-gray-300 font-light">{text}</span>
  </div>
);

export default TransparencyPromise;