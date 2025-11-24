import React from 'react';
import { SIGNATURE_FEATURES } from '../constants';

const Signature: React.FC = () => {
  return (
    <section id="signature" className="py-32 bg-stone-950">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-24 max-w-2xl mx-auto">
          <span className="block text-gold-400 text-xs tracking-[0.3em] uppercase mb-6">The Details</span>
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">Signature Elements</h2>
          <p className="text-stone-400 font-light">
            True luxury is found in the details that are felt rather than seen.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SIGNATURE_FEATURES.map((feature, idx) => (
            <div key={idx} className="group relative overflow-hidden bg-stone-900 border border-white/5 hover:border-white/20 transition-colors duration-500">
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={feature.image} 
                  alt={feature.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
              </div>
              <div className="p-8 lg:p-10">
                <h3 className="font-serif text-2xl text-white mb-4">{feature.title}</h3>
                <p className="text-stone-400 font-light leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Signature;