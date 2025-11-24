import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-stone-900 relative overflow-hidden">
      {/* Abstract background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-stone-800/20 to-transparent pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
          
          <div>
            <h2 className="font-serif text-5xl md:text-6xl text-white mb-8">Start a Dialogue</h2>
            <p className="text-stone-400 text-lg font-light mb-12 max-w-md">
              We work with homeowners, architects, and developers to create bespoke interior solutions. 
              Share your vision with us.
            </p>

            <div className="space-y-8">
               <div className="flex flex-col">
                  <span className="text-xs text-gold-400 uppercase tracking-widest mb-1">Inquiries</span>
                  <a href="mailto:orrenno.official@gmail.com" className="text-2xl text-white hover:text-gold-400 transition-colors font-serif italic">orrenno.official@gmail.com</a>
               </div>
               <div className="flex flex-col">
                  <span className="text-xs text-gold-400 uppercase tracking-widest mb-1">Social</span>
                  <a href="https://instagram.com/orrenno_furniture" target="_blank" rel="noreferrer" className="text-lg text-white hover:text-gold-400 transition-colors">@orrenno_furniture</a>
               </div>
            </div>
          </div>

          <form className="space-y-8 bg-stone-950 p-8 md:p-12 border border-white/5 shadow-2xl">
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs uppercase tracking-widest text-stone-500">Name</label>
              <input 
                type="text" 
                id="name"
                className="w-full bg-transparent border-b border-stone-700 text-white py-3 focus:outline-none focus:border-gold-400 transition-colors text-lg"
                placeholder="Your full name"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-xs uppercase tracking-widest text-stone-500">Email</label>
              <input 
                type="email" 
                id="email"
                className="w-full bg-transparent border-b border-stone-700 text-white py-3 focus:outline-none focus:border-gold-400 transition-colors text-lg"
                placeholder="your@email.com"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-xs uppercase tracking-widest text-stone-500">Project Details</label>
              <textarea 
                id="message"
                rows={4}
                className="w-full bg-transparent border-b border-stone-700 text-white py-3 focus:outline-none focus:border-gold-400 transition-colors text-lg resize-none"
                placeholder="Tell us about your space and timeline..."
              ></textarea>
            </div>
            <button type="submit" className="w-full md:w-auto px-10 py-4 bg-white text-stone-950 uppercase tracking-[0.2em] text-xs font-medium hover:bg-gold-400 transition-colors mt-4">
              Send Request
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;