import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Globe } from 'lucide-react';

const SocialLogin = () => {
  return (
    <div className="flex flex-col gap-3">
      <div className="relative flex items-center justify-center my-6">
        <div className="border-t border-gray-200 w-full"></div>
        <span className="bg-white/50 px-4 text-xs text-gray-400 absolute uppercase font-bold tracking-widest">Or continue with</span>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center justify-center gap-2 py-3 px-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors bg-white font-medium text-sm text-gray-700 shadow-sm"
        >
          <img src="https://www.google.com/favicon.ico" alt="Google" className="w-4 h-4" />
          Google
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center justify-center gap-2 py-3 px-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors bg-white font-medium text-sm text-gray-700 shadow-sm"
        >
          <img src="https://www.linkedin.com/favicon.ico" alt="LinkedIn" className="w-4 h-4" />
          LinkedIn
        </motion.button>
      </div>
    </div>
  );
};

export default SocialLogin;
