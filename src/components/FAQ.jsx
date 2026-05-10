import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Search, HelpCircle, ChevronDown, ChevronUp, Filter, Sparkles } from 'lucide-react';

const faqCategories = ['All', 'Rewards', 'Attendance', 'Security', 'Points'];

const faqs = [
  {
    category: 'Rewards',
    question: "How do I redeem my points for gift cards?",
    answer: "You can redeem your points by visiting the 'Rewards' page in your dashboard. Select the gift card you want, click 'Redeem', and follow the instructions. Most vouchers are sent to your email within 24 hours."
  },
  {
    category: 'Points',
    question: "When are performance points calculated?",
    answer: "Points are calculated in real-time based on your activity, including Jira ticket completion, attendance streaks, and peer feedback. Our AI models process these metrics daily to ensure accurate balance updates."
  },
  {
    category: 'Attendance',
    question: "What happens if I forget to check in?",
    answer: "Don't worry! You can manually submit a correction request through the 'Attendance Hub' for manager approval. Please note that consistent manual corrections may affect your 'Punctual Pro' badge eligibility."
  },
  {
    category: 'Security',
    question: "Is my personal data secure on RewardAI?",
    answer: "Absolutely. RewardAI uses enterprise-grade encryption and 256-bit SSL protection. We never share your individual feedback or data with third parties outside your organization's authorized administrators."
  },
  {
    category: 'Rewards',
    question: "Can I transfer points to a colleague?",
    answer: "Yes! Use the 'Peer Gifting' feature in the Rewards section. You can send a maximum of 500 points per month to colleagues as a way of saying thank you for their help."
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="faq" className="py-24 bg-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-emerald-500/5 rounded-full blur-[120px]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full text-sm font-bold mb-6"
          >
            <HelpCircle size={16} /> Support Center
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-gray-900 mb-6"
          >
            Got Questions? <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">We Have Answers.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-lg"
          >
            Everything you need to know about points, rewards, and how RewardAI works.
          </motion.p>
        </div>

        {/* Search & Filters */}
        <div className="max-w-4xl mx-auto mb-12 space-y-6">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search for an answer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-5 bg-gray-50 border border-gray-100 rounded-[2rem] text-lg focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:bg-white focus:border-emerald-500 transition-all shadow-sm"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {faqCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all border ${
                  activeCategory === cat 
                    ? 'bg-gray-900 text-white border-gray-900 shadow-lg' 
                    : 'bg-white text-gray-500 border-gray-100 hover:bg-gray-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="max-w-3xl mx-auto space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredFaqs.map((faq, index) => {
              const isOpen = activeIndex === index;
              return (
                <motion.div
                  key={faq.question}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`border rounded-[2rem] overflow-hidden transition-all duration-300 ${
                    isOpen ? 'border-emerald-100 bg-emerald-50/30' : 'border-gray-100 bg-white hover:border-emerald-100'
                  }`}
                >
                  <button
                    onClick={() => setActiveIndex(isOpen ? null : index)}
                    className="w-full px-8 py-6 flex items-center justify-between text-left group"
                  >
                    <div className="flex items-center gap-4">
                      <span className={`text-xs font-bold uppercase tracking-widest px-2 py-1 rounded-md ${
                        isOpen ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-400 group-hover:bg-emerald-50 group-hover:text-emerald-500'
                      }`}>
                        {faq.category}
                      </span>
                      <h4 className={`text-lg font-bold transition-colors ${isOpen ? 'text-gray-900' : 'text-gray-700'}`}>
                        {faq.question}
                      </h4>
                    </div>
                    <div className={`p-2 rounded-full transition-all ${isOpen ? 'bg-emerald-500 text-white rotate-180' : 'bg-gray-50 text-gray-400 group-hover:bg-emerald-50 group-hover:text-emerald-600'}`}>
                      {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </div>
                  </button>
                  
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="px-8 pb-8 pt-2">
                          <p className="text-gray-500 leading-relaxed text-base">
                            {faq.answer}
                          </p>
                          <div className="mt-6 flex items-center gap-2 text-xs font-bold text-emerald-600">
                            <Sparkles size={14} /> Was this helpful? <button className="hover:underline">Yes</button> / <button className="hover:underline">No</button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
          
          {filteredFaqs.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                <Search size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">No matching questions</h3>
              <p className="text-gray-500 mt-2">Try searching for different keywords or categories.</p>
            </div>
          )}
        </div>

        {/* Contact CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-20 text-center p-12 bg-gray-900 rounded-[3rem] text-white relative overflow-hidden"
        >
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">Can't find the answer you're looking for? Please chat with our friendly team.</p>
            <button className="gradient-btn px-10 py-4 rounded-2xl text-white font-bold shadow-lg">
              Contact Support
            </button>
          </div>
          <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px]"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
