import React, { useState } from 'react';
import { COLLECTIONS } from '../constants';
import { ArrowRight } from 'lucide-react';

const Collections: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section id="collections" className="bg-stone-900 py-32">
      <div className="container mx-auto px-6 md:px-12 mb-20">
        <span className="block text-gold-400 text-xs tracking-[0.3em] uppercase mb-4">Our Portfolio</span>
        <h2 className="font-serif text-4xl md:text-5xl text-white">Curated Collections</h2>
      </div>

      <div className="flex flex-col">
        {COLLECTIONS.map((collection) => (
          <div 
            key={collection.id} 
            className="group relative w-full min-h-[60vh] border-t border-white/5 overflow-hidden flex items-center"
            onMouseEnter={() => setActiveId(collection.id)}
            onMouseLeave={() => setActiveId(null)}
          >
            {/* Background Image Transition */}
            <div className="absolute inset-0 z-0 transition-opacity duration-700 ease-in-out opacity-40 group-hover:opacity-20">
              <img 
                src={collection.image} 
                alt={collection.name} 
                className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-stone-950/60 group-hover:bg-stone-950/80 transition-colors"></div>
            </div>

            <div className="container mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full py-12">
              <div className="lg:col-span-6">
                <h3 className="font-serif text-5xl md:text-7xl text-stone-300 group-hover:text-white transition-colors duration-500 group-hover:translate-x-4 transform">
                  {collection.name}
                </h3>
              </div>

              <div className={`lg:col-span-4 transition-all duration-500 delay-100 ${activeId === collection.id ? 'opacity-100 translate-y-0' : 'opacity-60 translate-y-4 lg:opacity-0 lg:translate-y-8'}`}>
                <p className="text-stone-300 text-lg font-light mb-8 leading-relaxed">
                  {collection.description}
                </p>
                <ul className="flex flex-wrap gap-4 mb-8">
                  {collection.features.map(feature => (
                    <li key={feature} className="text-xs text-gold-400 uppercase tracking-wider border border-gold-400/20 px-3 py-1 rounded-full">
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="flex items-center gap-3 text-white text-xs uppercase tracking-[0.2em] group/btn">
                   View Gallery 
                   <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-2" />
                </button>
              </div>
            </div>
          </div>
        ))}
        <div className="border-t border-white/5 w-full"></div>
      </div>
    </section>
  );
};

export default Collections;