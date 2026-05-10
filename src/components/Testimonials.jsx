import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Miller',
    role: 'Senior Developer',
    company: 'TechFlow',
    content: 'The RewardAI system has completely changed how our team perceives performance. The instant rewards and clear metrics have boosted our productivity by over 25%.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'HR Manager',
    company: 'InnovateX',
    content: 'Manually tracking bonuses used to take weeks. Now, it happens automatically with zero errors. The AI sentiment analysis is a game-changer for our culture.',
    rating: 5,
  },
  {
    name: 'Emma Thompson',
    role: 'Team Lead',
    company: 'Skyline Corp',
    content: 'My team loves the gamified badges. It has created a healthy competitive environment where everyone feels recognized for their specific contributions.',
    rating: 4,
  },
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">What Our <span className="text-primary-500">Users Say</span></h2>
          </div>

          <div className="relative glass p-10 md:p-16 rounded-[3rem] shadow-xl border-gray-100 min-h-[400px] flex flex-col justify-center">
            <Quote size={64} className="text-primary-500/10 absolute top-10 left-10" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="relative z-10"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[index].rating)].map((_, i) => (
                    <Star key={i} size={20} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>
                
                <p className="text-2xl md:text-3xl font-medium text-gray-800 mb-10 leading-relaxed italic">
                  "{testimonials[index].content}"
                </p>

                <div>
                  <h4 className="text-xl font-bold text-gray-900">{testimonials[index].name}</h4>
                  <p className="text-gray-500">{testimonials[index].role} at {testimonials[index].company}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-10 right-10 flex gap-4">
              <button onClick={prev} className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-primary-500 hover:text-white transition-all">
                <ChevronLeft size={24} />
              </button>
              <button onClick={next} className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-primary-500 hover:text-white transition-all">
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
