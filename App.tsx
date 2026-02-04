import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { Gallery } from './components/Gallery';
import { InfoSection } from './components/InfoSection';
import { Reviews } from './components/Reviews';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <InfoSection />
        <MenuSection />
        <Gallery />
        <Reviews />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}

export default App;