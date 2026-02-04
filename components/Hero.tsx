import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div id="hero" className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/1920/1080?grayscale&blur=2"
          alt="Mongolian BBQ Grill"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
        <div className="inline-block border-2 border-dragonGold p-2 mb-4 rounded-full">
            <span className="text-dragonGold font-bold px-4 py-1 uppercase tracking-widest text-sm">75 Years in Business</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-serif text-white font-bold mb-4 tracking-tight">
          Twin Dragon
          <span className="block text-dragonRed mt-2 drop-shadow-lg" style={{textShadow: '2px 2px 0 #fff'}}>Mongolian Bar-B-Q</span>
        </h1>
        <p className="mt-4 text-xl text-gray-200 max-w-2xl mx-auto font-light">
          Experience the authentic taste of Mongolian & Asian cuisine in the heart of Anchorage.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <a
            href="#menu"
            className="bg-dragonRed hover:bg-red-800 text-white font-bold py-3 px-8 rounded-sm transition-all duration-300 shadow-lg border border-red-900 uppercase tracking-wider"
          >
            View Menu
          </a>
          <a
            href="#info"
            className="bg-transparent hover:bg-white hover:text-black text-white font-bold py-3 px-8 rounded-sm transition-all duration-300 border-2 border-white uppercase tracking-wider"
          >
            Find Us
          </a>
        </div>
      </div>
    </div>
  );
};