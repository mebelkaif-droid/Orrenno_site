import React from 'react';

const Philosophy: React.FC = () => {
  return (
    <section id="philosophy" className="py-24 md:py-40 bg-stone-950">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          <div className="lg:col-span-5 order-2 lg:order-1">
             <div className="relative aspect-[3/4] overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=1932&auto=format&fit=crop" 
                  alt="Minimalist detail" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80"
                />
                <div className="absolute bottom-6 left-6 right-6 p-6 bg-stone-900/90 backdrop-blur text-center border border-white/5">
                  <p className="font-serif text-2xl italic text-white">"Well-being is the ultimate goal of design."</p>
                </div>
             </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <h2 className="font-serif text-4xl md:text-6xl text-white mb-12 leading-tight">
              Beyond <span className="text-stone-500">Decoration</span>. <br/>
              Towards <span className="italic text-gold-400">Architecture</span>.
            </h2>
            
            <div className="space-y-8 text-stone-400 font-light leading-relaxed text-lg">
              <p>
                Orrenno is a study in reduction. We strip away the superfluous to reveal the essence of living spaces. 
                Inspired by the great Italian minimalist tradition, our kitchens and wardrobes are not merely furniture; 
                they are architectural elements that define the volume of a room.
              </p>
              <p>
                We believe that a kitchen should be silent visually but powerful functionally. By integrating 
                cutting-edge ergonomics with honest materials—travertine, heat-treated oak, and matte glass—we 
                create spaces that induce a sense of calm in an otherwise chaotic world.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/10">
              <div>
                <h3 className="text-white text-xs tracking-[0.2em] uppercase mb-3">Human Centric</h3>
                <p className="text-stone-500 text-sm leading-relaxed">Designed around movement, intuition, and the ergonomics of daily rituals.</p>
              </div>
              <div>
                <h3 className="text-white text-xs tracking-[0.2em] uppercase mb-3">Quiet Luxury</h3>
                <p className="text-stone-500 text-sm leading-relaxed">Refined proportions and premium materials without shouting for attention.</p>
              </div>
              <div>
                <h3 className="text-white text-xs tracking-[0.2em] uppercase mb-3">Global Craft</h3>
                <p className="text-stone-500 text-sm leading-relaxed">Engineered in Europe, meticulously installed in the Pacific Northwest.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Philosophy;