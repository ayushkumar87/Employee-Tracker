import React from 'react';
import { motion } from 'framer-motion';
import { LogIn, UserCheck, Activity, Brain, Gift, MessageSquare } from 'lucide-react';

const steps = [
  {
    icon: LogIn,
    title: 'Login',
    desc: 'Secure portal access',
    color: 'bg-blue-500',
  },
  {
    icon: UserCheck,
    title: 'Attendance',
    desc: 'Smart verification',
    color: 'bg-green-500',
  },
  {
    icon: Activity,
    title: 'Performance',
    desc: 'Activity monitoring',
    color: 'bg-orange-500',
  },
  {
    icon: Brain,
    title: 'AI Analysis',
    desc: 'Pattern recognition',
    color: 'bg-purple-500',
  },
  {
    icon: Gift,
    title: 'Rewards',
    desc: 'Instant recognition',
    color: 'bg-pink-500',
  },
  {
    icon: MessageSquare,
    title: 'Feedback',
    desc: 'Continuous loop',
    color: 'bg-cyan-500',
  },
];

const ProcessTimeline = () => {
  return (
    <section className="section-padding bg-gray-900 text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">How It <span className="gradient-text">Works</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Our seamless workflow ensures that every positive contribution is tracked and rewarded automatically.
          </p>
        </div>

        <div className="relative">
          {/* Horizontal Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-blue-500/20 via-primary-500 to-purple-500/20 -translate-y-1/2"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className={`w-20 h-20 rounded-3xl ${step.color} flex items-center justify-center mb-6 shadow-2xl shadow-blue-500/20 group hover:scale-110 transition-transform cursor-default relative`}>
                  <step.icon size={32} className="text-white" />
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white text-gray-900 flex items-center justify-center font-bold text-sm">
                    {i + 1}
                  </div>
                </div>
                <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                <p className="text-gray-400 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
