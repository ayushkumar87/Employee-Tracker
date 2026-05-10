import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'AI Insights', href: '#ai-insights' },
    { name: 'Rewards', href: '#rewards' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'py-3 bg-white/95 backdrop-blur-md shadow-xl' : 'py-5 bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 no-underline">
            <div className="w-10 h-10 gradient-btn rounded-xl flex items-center justify-center text-white">
              <Rocket size={24} />
            </div>
            <span className={`text-2xl font-bold tracking-tight ${scrolled ? 'text-gray-900' : 'text-white'}`}>
              Reward<span className="text-primary-500">AI</span>
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            {menuItems.map((item) => (
              item.path ? (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`text-sm font-medium transition-colors hover:text-primary-500 no-underline ${
                    scrolled ? 'text-gray-600' : 'text-gray-200'
                  }`}
                >
                  {item.name}
                </Link>
              ) : (
                <a
                  key={item.name}
                  href={item.href}
                  className={`text-sm font-medium transition-colors hover:text-primary-500 no-underline ${
                    scrolled ? 'text-gray-600' : 'text-gray-200'
                  }`}
                >
                  {item.name}
                </a>
              )
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <Link to="/login" className={`px-5 py-2 text-sm font-semibold rounded-lg transition-all no-underline ${
              scrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
            }`}>
              Login
            </Link>
            <Link to="/register" className="gradient-btn px-6 py-2 text-sm font-semibold text-white rounded-lg shadow-md no-underline">
              Get Started
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 rounded-lg"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X className={scrolled ? 'text-gray-900' : 'text-white'} size={28} />
            ) : (
              <Menu className={scrolled ? 'text-gray-900' : 'text-white'} size={28} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {menuItems.map((item) => (
                item.path ? (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className="text-base font-medium text-gray-600 hover:text-primary-500 transition-colors no-underline"
                  >
                    {item.name}
                  </Link>
                ) : (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-base font-medium text-gray-600 hover:text-primary-500 transition-colors no-underline"
                  >
                    {item.name}
                  </a>
                )
              ))}
              <hr className="border-gray-100" />
              <div className="flex flex-col gap-3">
                <Link 
                  to="/login" 
                  className="w-full py-3 text-center font-semibold text-gray-700 rounded-lg bg-gray-50 no-underline"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="w-full py-3 text-center font-semibold text-white rounded-lg gradient-btn no-underline"
                  onClick={() => setIsOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
