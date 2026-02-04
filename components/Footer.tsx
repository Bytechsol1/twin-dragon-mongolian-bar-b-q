import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl font-serif font-bold text-dragonGold mb-4">Twin Dragon Mongolian Bar-B-Q</h2>
        <div className="flex justify-center space-x-6 mb-8 text-sm text-gray-400">
            <a href="#hero" className="hover:text-white">Home</a>
            <a href="#menu" className="hover:text-white">Menu</a>
            <a href="#info" className="hover:text-white">Locations</a>
            <a href="#reviews" className="hover:text-white">Reviews</a>
        </div>
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Twin Dragon Mongolian Bar-B-Q. All rights reserved.
        </p>
        <p className="text-gray-600 text-xs mt-2">
            Images provided by picsum.photos for demonstration.
        </p>
      </div>
    </footer>
  );
};