import React from 'react';
import { Check, DollarSign, Globe, Shield, Zap, ArrowRight, UserCheck } from 'lucide-react';

interface InfoSectionProps {
  onApply: () => void;
  onBrowse: () => void;
}

const InfoSection: React.FC<InfoSectionProps> = ({ onApply, onBrowse }) => {
  return (
    <section className="bg-[#0a0a12] py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-40">
        
        {/* For Companies */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative">
                <div className="absolute -inset-4 bg-relay-accent/5 rounded-full blur-[100px]"></div>
                <div className="relative bg-[#13131f] p-10 rounded-3xl border border-white/10">
                    <h3 className="text-xl font-medium mb-8 text-white">Transparent Pricing</h3>
                    <div className="flex items-baseline gap-2 mb-10">
                        <span className="text-5xl font-display font-light text-relay-accent">25%</span>
                        <span className="text-gray-400 text-sm tracking-wide">management fee</span>
                    </div>
                    <ul className="space-y-5">
                        <li className="flex items-center gap-4 text-gray-300 font-light">
                            <Check className="w-5 h-5 text-relay-accent stroke-[1.5]" />
                            <span>Only pay when you hire</span>
                        </li>
                        <li className="flex items-center gap-4 text-gray-300 font-light">
                            <Check className="w-5 h-5 text-relay-accent stroke-[1.5]" />
                            <span>Includes 30-day replacement guarantee</span>
                        </li>
                        <li className="flex items-center gap-4 text-gray-300 font-light">
                            <Check className="w-5 h-5 text-relay-accent stroke-[1.5]" />
                            <span>Full payroll & compliance handling</span>
                        </li>
                    </ul>
                    <button 
                      onClick={onBrowse}
                      className="w-full mt-10 bg-white text-black font-semibold text-xs tracking-wide uppercase py-4 rounded-full hover:bg-gray-200 transition-colors"
                    >
                        Browse Talent
                    </button>
                </div>
            </div>
            
            <div className="order-1 md:order-2">
                <div className="micro-label mb-4">Employers</div>
                <h2 className="text-4xl md:text-5xl font-display font-light mb-6 leading-tight">Scale your team<br/>without the overhead.</h2>
                <p className="text-gray-400 text-lg mb-10 font-light leading-relaxed">
                    European startups and tech companies face a massive talent shortage. 
                    We give you instant access to senior talent in similar timezones who communicate perfectly in English.
                </p>
                <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                    <div>
                        <div className="w-6 h-px bg-relay-accent/50 mb-4"></div>
                        <h4 className="text-white font-medium text-lg mb-2">Timezone Aligned</h4>
                        <p className="text-sm text-gray-400 font-light">Nigeria (GMT+1) is perfectly aligned with London, Berlin, and Paris.</p>
                    </div>
                    <div>
                        <div className="w-6 h-px bg-relay-accent/50 mb-4"></div>
                        <h4 className="text-white font-medium text-lg mb-2">Culture Fit</h4>
                        <p className="text-sm text-gray-400 font-light">Talent with experience in agile, western workflows and startups.</p>
                    </div>
                </div>
            </div>
        </div>

        {/* FOR TALENT SECTION - UPDATED */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Visual Column */}
            <div className="relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-relay-purple/10 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="relative z-10 rounded-3xl overflow-hidden border border-white/5">
                    <img 
                        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop" 
                        alt="Talent at work" 
                        className="w-full h-[500px] object-cover transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a12] via-[#0a0a12]/20 to-transparent mix-blend-multiply"></div>
                    <div className="absolute bottom-6 left-6 right-6">
                        <div className="p-5 rounded-2xl border border-white/10 bg-[#13131f]/60 backdrop-blur-md">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-relay-purple/20 flex items-center justify-center border border-relay-purple/50">
                                    <UserCheck className="w-5 h-5 text-relay-purple" />
                                </div>
                                <div>
                                    <p className="text-white font-medium">Relay Verified</p>
                                    <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-widest mt-0.5">Global Standard</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Floating Badge */}
                <div className="absolute -top-6 -right-6 bg-[#13131f] border border-white/10 text-white p-6 rounded-3xl hidden lg:block">
                    <div className="text-3xl font-display font-light text-relay-purple mb-1">3-5x</div>
                    <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest leading-tight">Income<br/>Increase</div>
                </div>
            </div>

            {/* Text Column */}
            <div>
                <div className="micro-label mb-4 text-relay-purple">For Talent</div>
                
                <h2 className="text-4xl md:text-5xl font-display font-light text-white mb-6 leading-tight">
                  Elevate your career.<br />
                  <span className="text-relay-purple font-medium">Earn 3-5x More.</span>
                </h2>
                
                <p className="text-xl text-gray-400 mb-10 font-light leading-relaxed">
                  Access international remote opportunities with zero platform fees.
                </p>

                <div className="space-y-4 mb-12">
                  <BenefitRow text="Earn $40K-80K/year (vs $12K-30K locally)" />
                  <BenefitRow text="Work for European & US companies" />
                  <BenefitRow text="Zero platform fees (unlike Upwork's 20%)" />
                  <BenefitRow text="Paid in USD (stable income)" />
                  <BenefitRow text="We verify your skills (build credibility)" />
                </div>

                <button 
                  onClick={onApply}
                  className="inline-flex items-center gap-3 bg-relay-purple text-white px-10 py-5 rounded-full text-xs font-semibold uppercase tracking-wide hover:bg-[#5f00d9] transition-all"
                >
                  Apply to Join
                  <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </div>

      </div>
    </section>
  );
};

const BenefitRow: React.FC<{ text: string }> = ({ text }) => (
  <div className="flex items-start gap-4">
    <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center mt-0.5">
      <Check className="w-4 h-4 text-relay-purple stroke-[2]" />
    </div>
    <span className="text-gray-300 font-light">{text}</span>
  </div>
);

export default InfoSection;