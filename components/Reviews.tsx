import React, { useState } from 'react';
import { Star, Quote, Filter, PenLine, Send } from 'lucide-react';
import { Review } from '../types';

const initialReviews: Review[] = [
  {
    id: 1,
    author: 'Kyroki',
    date: '2013-05-18',
    rating: 5,
    title: 'Fresh vegetable & delicious B.B.Q',
    content: 'I get used to enjoy B.B.Q with family for health. Whenever I eat food, I am able to recognize freshness of food and mood of room changed.'
  },
  {
    id: 2,
    author: 'Local Guide',
    date: '2023-11-15',
    rating: 4,
    title: 'Great Lunch Spot',
    content: 'Twin Dragon has been a staple in North Star for years. The Mongolian Beef is always consistent and the staff is friendly.'
  },
  {
    id: 3,
    author: 'Anchorage Foodie',
    date: '2024-01-10',
    rating: 5,
    title: 'Best Spring Rolls',
    content: 'The spring rolls here are massive and delicious. Definitely try the Sizzling Rice Soup as well!'
  },
  {
    id: 4,
    author: 'Sarah Jenkins',
    date: '2024-02-02',
    rating: 5,
    title: 'Hidden Gem',
    content: 'Been coming here for 20 years. The quality never drops. Love the atmosphere!'
  }
];

export const Reviews: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [sortBy, setSortBy] = useState<'newest' | 'highest' | 'lowest'>('newest');
  const [isWriting, setIsWriting] = useState(false);
  
  // Form State
  const [newReview, setNewReview] = useState({
      author: '',
      title: '',
      content: '',
      rating: 5
  });

  const handleSort = (type: 'newest' | 'highest' | 'lowest') => {
      setSortBy(type);
  };

  const sortedReviews = [...reviews].sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === 'highest') return b.rating - a.rating;
      if (sortBy === 'lowest') return a.rating - b.rating;
      return 0;
  });

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const review: Review = {
          id: Date.now(),
          ...newReview,
          date: new Date().toISOString().split('T')[0]
      };
      setReviews([review, ...reviews]);
      setIsWriting(false);
      setNewReview({ author: '', title: '', content: '', rating: 5 });
  };

  return (
    <section id="reviews" className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-dragonBlack">Customer Reviews</h2>
          <div className="flex justify-center items-center mt-4 text-yellow-500 gap-1">
             <Star className="fill-current w-6 h-6" />
             <span className="text-dragonBlack font-bold text-2xl ml-2">4.8</span>
             <span className="text-gray-500 text-lg ml-1">({reviews.length} Reviews)</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <div className="flex items-center space-x-2 bg-white p-2 rounded-lg shadow-sm">
                <Filter className="w-5 h-5 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Sort by:</span>
                <select 
                    value={sortBy} 
                    onChange={(e) => handleSort(e.target.value as any)}
                    className="bg-transparent border-none text-sm font-bold text-dragonRed focus:ring-0 cursor-pointer"
                >
                    <option value="newest">Newest</option>
                    <option value="highest">Highest Rating</option>
                    <option value="lowest">Lowest Rating</option>
                </select>
            </div>
            <button 
                onClick={() => setIsWriting(!isWriting)}
                className="flex items-center px-6 py-2 bg-dragonBlack text-white rounded-full hover:bg-gray-800 transition-colors shadow-md"
            >
                <PenLine className="w-4 h-4 mr-2" />
                {isWriting ? 'Cancel Review' : 'Write a Review'}
            </button>
        </div>

        {/* Review Form */}
        {isWriting && (
            <div className="bg-white p-6 rounded-xl shadow-lg mb-10 border-t-4 border-dragonRed animate-in slide-in-from-top-4 duration-300">
                <h3 className="text-xl font-bold mb-4">Share your experience</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input 
                            required
                            type="text" 
                            placeholder="Your Name" 
                            value={newReview.author}
                            onChange={e => setNewReview({...newReview, author: e.target.value})}
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-dragonRed focus:outline-none"
                        />
                         <input 
                            required
                            type="text" 
                            placeholder="Review Title" 
                            value={newReview.title}
                            onChange={e => setNewReview({...newReview, title: e.target.value})}
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-dragonRed focus:outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-gray-600 mb-1">Rating</label>
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setNewReview({...newReview, rating: star})}
                                    className="focus:outline-none transform hover:scale-110 transition-transform"
                                >
                                    <Star 
                                        className={`w-8 h-8 ${star <= newReview.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                                    />
                                </button>
                            ))}
                        </div>
                    </div>
                    <textarea 
                        required
                        rows={4}
                        placeholder="Tell us about your meal..."
                        value={newReview.content}
                        onChange={e => setNewReview({...newReview, content: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-dragonRed focus:outline-none"
                    ></textarea>
                    <button 
                        type="submit" 
                        className="w-full md:w-auto px-8 py-3 bg-dragonRed text-white font-bold rounded-lg hover:bg-red-800 transition-colors flex items-center justify-center"
                    >
                        <Send className="w-4 h-4 mr-2" /> Submit Review
                    </button>
                </form>
            </div>
        )}

        {/* Reviews List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedReviews.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 relative hover:shadow-md transition-shadow">
              <Quote className="absolute top-4 right-4 text-dragonRed opacity-10 w-12 h-12" />
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                  />
                ))}
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">{review.title}</h3>
              <p className="text-gray-600 mb-6 italic line-clamp-4">"{review.content}"</p>
              <div className="flex items-center justify-between border-t border-gray-200 pt-4 mt-auto">
                <span className="font-bold text-dragonRed">{review.author}</span>
                <span className="text-xs text-gray-500 uppercase tracking-wide">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};