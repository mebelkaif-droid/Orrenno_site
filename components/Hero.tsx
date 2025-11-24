import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Parallax-like fixed positioning */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop" 
          alt="Luxury minimalist kitchen"
          className="w-full h-full object-cover opacity-60 scale-105 animate-fade-in"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/40 via-transparent to-stone-950/90"></div>
      </div>

      <div className="relative z-10 container mx-auto h-full px-6 md:px-12 flex flex-col justify-end pb-32 md:pb-40">
        <div className="max-w-4xl animate-fade-in-up">
          <p className="text-gold-400 text-xs md:text-sm tracking-[0.3em] uppercase mb-6 border-l border-gold-400 pl-4">
            Seattle • Custom-Built • Italian Design
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-[1.1] mb-8">
            Where silence <br />
            <span className="italic text-stone-300">meets design.</span>
          </h1>
          <p className="text-stone-300 text-lg md:text-xl max-w-xl font-light leading-relaxed border-l-0 md:border-l border-white/20 md:pl-8">
            Orrenno creates architectural interiors where function is hidden and beauty is revealed. 
            Crafted in Europe, tailored for the modern American home.
          </p>
          
          <div className="mt-12 flex flex-wrap gap-6">
            <a href="#contact" className="group relative px-8 py-4 bg-white text-stone-950 text-xs tracking-[0.2em] uppercase hover:bg-stone-200 transition-colors overflow-hidden">
              <span className="relative z-10">Start a Project</span>
            </a>
            <a href="#collections" className="group px-8 py-4 border border-white/20 text-white text-xs tracking-[0.2em] uppercase hover:border-white transition-colors">
              Explore Collections
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;