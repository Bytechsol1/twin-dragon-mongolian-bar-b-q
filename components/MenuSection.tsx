import React, { useState } from 'react';
import { MenuItem } from '../types';
import { Sparkles } from 'lucide-react';

const menuItems: MenuItem[] = [
  // Specials
  {
    id: 's1',
    category: 'Specials',
    name: 'Mongolian Deluxe Platter',
    description: 'A grand combination of beef, chicken, and shrimp stir-fried with mixed vegetables.',
    price: '$18.95',
    image: 'https://picsum.photos/seed/deluxe/400/300',
    isSpecial: true
  },
  {
    id: 's2',
    category: 'Specials',
    name: 'Dragon Fire Chicken',
    description: 'Crispy chicken tossed in our secret spicy dragon sauce with peppers.',
    price: '$16.50',
    image: 'https://picsum.photos/seed/dragonfire/400/300',
    isSpecial: true
  },
  // Appetizers
  {
    id: 'a1',
    category: 'Appetizers',
    name: 'Spring Rolls (Egg Roll)',
    description: 'Crispy fried rolls filled with fresh vegetables. (1 pc)',
    price: '$2.50',
    image: 'https://picsum.photos/seed/springroll/400/300'
  },
  {
    id: 'a2',
    category: 'Appetizers',
    name: 'Fried Dumpling (10)',
    description: 'Pan-fried dumplings with savory pork and vegetable filling.',
    price: '$9.95',
    image: 'https://picsum.photos/seed/dumpling/400/300'
  },
  {
    id: 'a3',
    category: 'Appetizers',
    name: 'Fried Wonton (8)',
    description: 'Crispy wonton wrappers served with sweet and sour sauce.',
    price: '$7.50',
    image: 'https://picsum.photos/seed/wonton/400/300'
  },
  {
    id: 'a4',
    category: 'Appetizers',
    name: 'Crab Rangoon (6)',
    description: 'Crispy wontons filled with cream cheese and imitation crab meat.',
    price: '$8.50',
    image: 'https://picsum.photos/seed/crab/400/300'
  },
  // Soup
  {
    id: 'so1',
    category: 'Soup',
    name: 'Sizzling Rice Soup',
    description: 'A savory broth with chicken, shrimp, vegetables and crispy rice.',
    price: '$10.95',
    image: 'https://picsum.photos/seed/sizzlingsoup/400/300'
  },
  {
    id: 'so2',
    category: 'Soup',
    name: 'Hot And Sour Soup',
    description: 'Classic spicy and tangy soup with tofu, bamboo shoots, and mushrooms.',
    price: '$4.50 (Cup) / $8.50 (Bowl)',
    image: 'https://picsum.photos/seed/hotnsour/400/300'
  },
  {
    id: 'so3',
    category: 'Soup',
    name: 'Wonton Soup',
    description: 'Delicate pork wontons in a clear, flavorful chicken broth.',
    price: '$4.50 (Cup) / $8.50 (Bowl)',
    image: 'https://picsum.photos/seed/wontonsoup/400/300'
  },
  {
    id: 'so4',
    category: 'Soup',
    name: 'Egg Drop Soup',
    description: 'Silky ribbons of egg in a soothing chicken broth.',
    price: '$3.95 (Cup) / $7.50 (Bowl)',
    image: 'https://picsum.photos/seed/eggdrop/400/300'
  },
  // Beef
  {
    id: 'b1',
    category: 'Beef',
    name: 'Twin Dragon Beef',
    description: 'Our signature beef dish, stir-fried with house special spices.',
    price: '$16.95',
    image: 'https://picsum.photos/seed/dragonbeef/400/300',
    isSpecial: true
  },
  {
    id: 'b2',
    category: 'Beef',
    name: 'Mongolian Beef',
    description: 'Tender flank steak stir-fried with green onions in a savory brown sauce.',
    price: '$15.95',
    image: 'https://picsum.photos/seed/mongolianbeef/400/300'
  },
  {
    id: 'b3',
    category: 'Beef',
    name: 'Ginger Beef',
    description: 'Crispy beef strips tossed in a zesty, sweet ginger glaze.',
    price: '$16.50',
    image: 'https://picsum.photos/seed/gingerbeef/400/300'
  },
  {
    id: 'b4',
    category: 'Beef',
    name: 'Beef with Broccoli',
    description: 'Classic stir-fry with tender beef and fresh broccoli florets.',
    price: '$14.95',
    image: 'https://picsum.photos/seed/beefbroccoli/400/300'
  },
  // Chicken
  {
    id: 'c1',
    category: 'Chicken',
    name: 'Kung Pao Chicken',
    description: 'Diced chicken with peanuts, vegetables, and chili peppers.',
    price: '$13.95',
    image: 'https://picsum.photos/seed/kungpao/400/300'
  },
  {
    id: 'c2',
    category: 'Chicken',
    name: 'Sweet & Sour Chicken',
    description: 'Breaded chicken breast served with pineapple and bell peppers.',
    price: '$13.95',
    image: 'https://picsum.photos/seed/sweetnsour/400/300'
  },
  // Pork
  {
    id: 'p1',
    category: 'Pork',
    name: 'Sweet & Sour Pork',
    description: 'Crispy pork chunks with pineapple, onions, and bell peppers.',
    price: '$13.95',
    image: 'https://picsum.photos/seed/pork/400/300'
  },
  {
    id: 'p2',
    category: 'Pork',
    name: 'Mu Shu Pork',
    description: 'Shredded pork with cabbage and egg, served with pancakes.',
    price: '$14.50',
    image: 'https://picsum.photos/seed/mushu/400/300'
  }
];

const categories = ['Specials', 'Appetizers', 'Soup', 'Beef', 'Chicken', 'Pork'] as const;

export const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<typeof categories[number]>('Specials');

  return (
    <section id="menu" className="py-20 bg-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-dragonBlack mb-4">Our Menu</h2>
          <div className="w-24 h-1 bg-dragonRed mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our extensive selection of authentic Mongolian and Chinese dishes. 
            From our sizzling soups to our signature Twin Dragon Beef, every dish is prepared with fresh ingredients.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-dragonRed text-white shadow-lg scale-105'
                  : 'bg-white text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 animate-in fade-in duration-500">
          {menuItems
            .filter((item) => item.category === activeCategory)
            .map((item) => (
              <div 
                key={item.id} 
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col sm:flex-row border border-gray-100"
              >
                <div className="sm:w-1/3 h-48 sm:h-auto relative overflow-hidden group">
                    <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    {item.isSpecial && (
                        <div className="absolute top-2 left-2 bg-dragonGold text-dragonBlack text-xs font-bold px-2 py-1 rounded-sm flex items-center shadow-sm">
                            <Sparkles className="w-3 h-3 mr-1" /> SPECIAL
                        </div>
                    )}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                        <h4 className="text-xl font-bold text-gray-900 font-serif">{item.name}</h4>
                        <span className="text-lg font-bold text-dragonRed ml-4">{item.price}</span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-dashed border-gray-200">
                      <button className="text-sm font-bold text-dragonBlack hover:text-dragonRed uppercase tracking-wider transition-colors">
                          Order Now
                      </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
        
        <div className="mt-12 text-center">
            <p className="text-gray-500 text-sm italic">* Prices subject to change. Please inform server of any food allergies.</p>
        </div>
      </div>
    </section>
  );
};