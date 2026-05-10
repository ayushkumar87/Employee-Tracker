import React from 'react';
import { motion } from 'framer-motion';
import { 
  LogIn, 
  Calendar, 
  BarChart3, 
  Coins, 
  Gift, 
  Award, 
  MessageSquareHeart, 
  LayoutDashboard, 
  ListOrdered, 
  Lightbulb 
} from 'lucide-react';

const features = [
  {
    title: 'Employee Login',
    description: 'Secure and personalized access for every team member.',
    icon: LogIn,
    color: 'bg-blue-500',
  },
  {
    title: 'Attendance Tracking',
    description: 'Automated check-ins with AI-powered geo-fencing.',
    icon: Calendar,
    color: 'bg-green-500',
  },
  {
    title: 'AI Performance Analytics',
    description: 'Deep insights into productivity and growth patterns.',
    icon: BarChart3,
    color: 'bg-purple-500',
  },
  {
    title: 'Reward Points',
    description: 'Gamified system to earn points for every achievement.',
    icon: Coins,
    color: 'bg-yellow-500',
  },
  {
    title: 'Bonus Management',
    description: 'Transparent and automated bonus distribution system.',
    icon: Gift,
    color: 'bg-pink-500',
  },
  {
    title: 'Employee Badges',
    description: 'Visual recognition for skills and milestones.',
    icon: Award,
    color: 'bg-red-500',
  },
  {
    title: 'AI Feedback Analysis',
    description: 'Sentiment analysis from peer reviews and feedback.',
    icon: MessageSquareHeart,
    color: 'bg-cyan-500',
  },
  {
    title: 'Productivity Dashboard',
    description: 'Real-time monitoring of tasks and performance KPIs.',
    icon: LayoutDashboard,
    color: 'bg-indigo-500',
  },
  {
    title: 'Leaderboards',
    description: 'Healthy competition with department-wise rankings.',
    icon: ListOrdered,
    color: 'bg-orange-500',
  },
  {
    title: 'Smart Recommendations',
    description: 'AI-driven suggestions for rewards and training.',
    icon: Lightbulb,
    color: 'bg-teal-500',
  },
];

const Features = () => {
  return (
    <section id="features" className="section-padding bg-[#f8fafc]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary-600 font-bold tracking-wider uppercase text-sm"
          >
            Capabilities
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mt-3 text-gray-900"
          >
            Everything you need for <span className="gradient-text">Success</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 mt-4 max-w-2xl mx-auto"
          >
            Our AI-driven platform provides a comprehensive suite of tools to manage, 
            reward, and grow your workforce efficiently.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -10 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all"
            >
              <div className={`${feature.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg`}>
                <feature.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
