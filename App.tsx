import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Collections from './components/Collections';
import Signature from './components/Signature';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-stone-950 min-h-screen text-stone-200 selection:bg-gold-400 selection:text-stone-950">
      <Navigation />
      <main>
        <Hero />
        <Philosophy />
        <Collections />
        <Signature />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;