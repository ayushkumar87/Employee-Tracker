import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Loader2, RefreshCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const OTPVerification = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputs = useRef([]);
  const navigate = useNavigate();

  const handleChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/login'); // Redirect to login after verification
    }, 2000);
  };

  return (
    <div>
      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-primary-50 text-primary-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShieldCheck size={32} />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Verify OTP</h2>
        <p className="text-gray-500">Enter the 6-digit code sent to your email</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-8">
        <div className="flex justify-between gap-2">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={(el) => (inputs.current[i] = el)}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className="w-full h-14 text-center text-2xl font-bold rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all bg-white"
            />
          ))}
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting || otp.some(d => !d)}
          className="gradient-btn w-full py-4 rounded-2xl text-white font-bold text-lg flex items-center justify-center gap-2 shadow-lg disabled:opacity-70"
        >
          {isSubmitting ? <Loader2 className="animate-spin" /> : 'Verify & Continue'}
        </button>

        <div className="text-center">
          <p className="text-sm text-gray-500">
            Didn't receive code? <button type="button" className="text-primary-500 font-bold hover:text-primary-600 flex items-center gap-1 mx-auto mt-2">
              <RefreshCcw size={14} /> Resend Code
            </button>
          </p>
        </div>
      </form>
    </div>
  );
};

export default OTPVerification;
