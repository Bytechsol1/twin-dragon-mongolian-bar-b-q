import React from 'react';
import { Clock, MapPin, Phone, CreditCard, ShieldCheck } from 'lucide-react';

export const InfoSection: React.FC = () => {
  return (
    <section id="info" className="py-20 bg-dragonBlack text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info Column */}
          <div className="space-y-12">
            <div>
              <h2 className="text-4xl font-serif font-bold text-dragonGold mb-6">Visit Us</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                    <MapPin className="w-6 h-6 text-dragonRed mr-4 mt-1" />
                    <div>
                        <p className="text-xl font-bold">Address</p>
                        <p className="text-gray-300">612 E 15th Ave</p>
                        <p className="text-gray-300">Anchorage, AK 99501</p>
                        <p className="text-sm text-gray-500 mt-1">North Star Neighborhood</p>
                    </div>
                </div>
                
                <div className="flex items-start">
                    <Phone className="w-6 h-6 text-dragonRed mr-4 mt-1" />
                    <div>
                        <p className="text-xl font-bold">Phone</p>
                        <a href="tel:9072767535" className="text-gray-300 hover:text-white transition-colors">
                            (907) 276-7535
                        </a>
                        <div className="text-sm text-gray-500 mt-1">
                            Fax: (907) 258-5556
                        </div>
                    </div>
                </div>

                <div className="flex items-start">
                    <CreditCard className="w-6 h-6 text-dragonRed mr-4 mt-1" />
                    <div>
                        <p className="text-xl font-bold">Payment Methods</p>
                        <p className="text-gray-300">MasterCard, Visa</p>
                    </div>
                </div>
              </div>
            </div>

            <div className="bg-neutral-800 p-8 rounded-lg border-l-4 border-dragonGold">
                <h3 className="text-2xl font-serif font-bold text-white mb-4 flex items-center">
                    <Clock className="w-6 h-6 mr-3 text-dragonGold" />
                    Opening Hours
                </h3>
                <ul className="space-y-4">
                    <li className="flex justify-between border-b border-gray-700 pb-2">
                        <span className="text-gray-400">Mon - Thu</span>
                        <span className="font-bold">11:00 am - 10:00 pm</span>
                    </li>
                    <li className="flex justify-between border-b border-gray-700 pb-2">
                        <span className="text-gray-400">Fri - Sat</span>
                        <span className="font-bold">11:00 am - 10:30 pm</span>
                    </li>
                    <li className="flex justify-between pb-2">
                        <span className="text-gray-400">Sunday</span>
                        <span className="font-bold">12:00 pm - 9:30 pm</span>
                    </li>
                </ul>
            </div>
          </div>

          {/* Map Column */}
          <div className="h-full min-h-[400px] rounded-lg overflow-hidden relative bg-neutral-800">
             {/* Simple Map Placeholder visual */}
             <div className="absolute inset-0 flex items-center justify-center">
                 <img 
                    src="https://picsum.photos/seed/map/800/600?grayscale" 
                    alt="Map Location" 
                    className="w-full h-full object-cover opacity-50"
                 />
                 <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-40 p-6 text-center">
                    <ShieldCheck className="w-12 h-12 text-dragonGold mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-2">75 Years in Business</h3>
                    <p className="text-gray-300 mb-6">Serving the Anchorage community with pride.</p>
                    <a 
                        href="https://maps.google.com/?q=612+E+15th+Ave,+Anchorage,+AK+99501" 
                        target="_blank" 
                        rel="noreferrer"
                        className="bg-dragonRed hover:bg-red-700 text-white font-bold py-3 px-6 rounded-full transition-colors"
                    >
                        Get Directions
                    </a>
                 </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};