import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Hours & Location', href: '#info' },
    { name: 'Reviews', href: '#reviews' },
  ];

  return (
    <nav className="bg-dragonBlack text-white sticky top-0 z-50 shadow-lg border-b-4 border-dragonRed">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <div className="flex-shrink-0 cursor-pointer" onClick={() => window.location.href = '#'}>
              <span className="text-dragonGold font-serif text-2xl font-bold tracking-wider">Twin Dragon</span>
              <span className="block text-xs text-gray-400 uppercase tracking-widest">Mongolian Bar-B-Q</span>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="hover:text-dragonGold px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <a href="tel:9072767535" className="flex items-center text-dragonGold hover:text-white transition-colors">
              <Phone className="w-4 h-4 mr-2" />
              <span className="font-bold">(907) 276-7535</span>
            </a>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block w-6 h-6" /> : <Menu className="block w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-neutral-900 border-t border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-gray-300 hover:text-dragonGold block px-3 py-2 rounded-md text-base font-medium"
              >
                {link.name}
              </a>
            ))}
            <a href="tel:9072767535" className="text-dragonGold block px-3 py-2 rounded-md text-base font-medium flex items-center">
               <Phone className="w-4 h-4 mr-2" /> Call Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};