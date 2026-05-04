import React from 'react';
import { VALUE_PROPS } from '../constants';

const WhyRelay: React.FC = () => {
  return (
    <section className="py-32 bg-[#0a0a12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20 flex flex-col items-center text-center">
            <div className="micro-label mb-4">Value Proposition</div>
            <h2 className="text-4xl sm:text-5xl font-display font-light mb-6">
              Why <span className="accent-text font-medium">Relay?</span>
            </h2>
            <p className="text-gray-400 max-w-2xl text-lg font-light leading-relaxed">
                We bridge the gap between European innovation and African talent with speed, compliance, and trust.
            </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {VALUE_PROPS.map((prop, idx) => (
            <div key={idx} className="relative pt-6">
              <div className="absolute top-0 left-0 w-8 h-px bg-relay-accent/50"></div>
              <div className="absolute top-0 left-8 right-0 h-px bg-white/10"></div>
              
              <prop.icon className="w-8 h-8 text-relay-accent mb-6" strokeWidth={1.5} />
              <h3 className="text-lg font-medium text-white mb-3">{prop.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed font-light">{prop.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyRelay;