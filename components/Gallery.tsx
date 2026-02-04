import React from 'react';

const galleryImages = [
    { url: 'https://picsum.photos/seed/mongolianbbq1/800/600', alt: 'Chef preparing BBQ' },
    { url: 'https://picsum.photos/seed/restaurantinterior/800/600', alt: 'Restaurant Interior' },
    { url: 'https://picsum.photos/seed/fancybeef/800/800', alt: 'Signature Beef Dish' },
    { url: 'https://picsum.photos/seed/dumplings/800/600', alt: 'Fresh Dumplings' },
    { url: 'https://picsum.photos/seed/familyeating/800/600', alt: 'Family Dining' },
    { url: 'https://picsum.photos/seed/springrolls/800/800', alt: 'Crispy Spring Rolls' },
];

export const Gallery: React.FC = () => {
    return (
        <section id="gallery" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif font-bold text-dragonBlack mb-4">Gallery</h2>
                    <div className="w-24 h-1 bg-dragonRed mx-auto"></div>
                    <p className="mt-4 text-gray-600">A glimpse into our atmosphere and culinary creations.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {galleryImages.map((img, index) => (
                        <div 
                            key={index} 
                            className={`group relative overflow-hidden rounded-lg shadow-lg cursor-pointer ${index === 2 || index === 5 ? 'md:row-span-1' : ''}`}
                        >
                            <img 
                                src={img.url} 
                                alt={img.alt} 
                                className="w-full h-72 object-cover transform transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300 flex items-center justify-center">
                                <span className="text-white text-lg font-bold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                    {img.alt}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};