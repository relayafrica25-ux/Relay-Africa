import React, { useState } from 'react';
import { UserType } from '../types';
import { Search, Handshake, Code2, FileCheck, Rocket, Users } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const [activeTab, setActiveTab] = useState<UserType>('company');

  const companySteps = [
    {
      icon: Search,
      title: "Browse Profiles",
      desc: "Filter through our curated list of pre-vetted senior talent based on your stack."
    },
    {
      icon: Handshake,
      title: "Request Intro",
      desc: "Select who you like. We schedule interviews within 48 hours."
    },
    {
      icon: Code2,
      title: "Interview & Hire",
      desc: "Conduct your final technical round. If it's a match, they join your team instantly."
    }
  ];

  const engineerSteps = [
    {
      icon: FileCheck,
      title: "Apply & Get Vetted",
      desc: "Pass our coding challenges and technical interviews to join the elite top 2%."
    },
    {
      icon: Users,
      title: "Profile Goes Live",
      desc: "We build you a world-class profile showcasing your skills to European tech giants."
    },
    {
      icon: Rocket,
      title: "Get Matched",
      desc: "Receive interview requests from companies. Accept the offers that excite you."
    }
  ];

  const steps = activeTab === 'company' ? companySteps : engineerSteps;

  return (
    <section className="py-32 relative bg-[#0d0d17] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <div className="micro-label mb-4">Process</div>
            <h2 className="text-4xl sm:text-5xl font-display font-light">
              How <span className="text-white font-medium">Relay</span> Works
            </h2>
          </div>
          
          <div className="inline-flex bg-white/5 p-1 rounded-full border border-white/10">
            <button
              onClick={() => setActiveTab('company')}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold tracking-wide uppercase transition-all ${
                activeTab === 'company' 
                  ? 'bg-white text-black' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              For Companies
            </button>
            <button
              onClick={() => setActiveTab('engineer')}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold tracking-wide uppercase transition-all ${
                activeTab === 'engineer' 
                  ? 'bg-relay-purple text-white' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              For Talent
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-x-12 gap-y-16 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-[28px] left-8 w-[calc(100%-4rem)] h-px bg-white/10 z-0"></div>

          {steps.map((step, idx) => (
            <div key={idx} className="relative z-10 group">
              <div className="flex items-center gap-4 mb-8">
                 <div className={`w-14 h-14 rounded-full flex items-center justify-center bg-[#0d0d17] border
                  ${activeTab === 'company' ? 'border-relay-accent/30 text-relay-accent' : 'border-relay-purple/30 text-relay-purple'} transition-all group-hover:scale-110 duration-300`}>
                  <step.icon className="w-6 h-6" />
                 </div>
                 <div className="text-4xl font-display font-light opacity-20 group-hover:opacity-40 transition-opacity">
                   0{idx + 1}
                 </div>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white">{step.title}</h3>
              <p className="text-gray-400 leading-relaxed font-light">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 pt-10 border-t border-white/5 flex justify-center">
           <button className={`px-10 py-4 rounded-full text-sm font-semibold tracking-wide uppercase transition-all ${
               activeTab === 'company' 
               ? 'bg-white text-black hover:bg-gray-200'
               : 'bg-relay-purple text-white'
           }`}>
               {activeTab === 'company' ? 'Browse Talent' : 'Apply Now'}
           </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;