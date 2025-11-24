import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-950 py-12 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
           <span className="font-serif text-xl text-white tracking-widest uppercase block mb-2">Orrenno</span>
           <span className="text-stone-500 text-xs uppercase tracking-wider">Custom Built Elegance • Seattle</span>
        </div>
        
        <div className="flex gap-8">
           <a href="#" className="text-stone-500 hover:text-white text-xs uppercase tracking-widest transition-colors">Privacy</a>
           <a href="#" className="text-stone-500 hover:text-white text-xs uppercase tracking-widest transition-colors">Credits</a>
        </div>
        
        <div className="text-stone-600 text-xs">
          &copy; {new Date().getFullYear()} Orrenno. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;