import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, TrendingUp, Heart, ShieldCheck, Zap, BarChart } from 'lucide-react';

const benefits = [
  {
    icon: TrendingUp,
    title: 'Improved Productivity',
    desc: 'Automated tracking and gamified rewards lead to a 30% increase in output.',
    color: 'text-blue-500',
    bg: 'bg-blue-50',
  },
  {
    icon: Heart,
    title: 'Employee Satisfaction',
    desc: 'Fair recognition and meaningful rewards boost morale and retention rates.',
    color: 'text-pink-500',
    bg: 'bg-pink-50',
  },
  {
    icon: ShieldCheck,
    title: 'Fair Reward Decisions',
    desc: 'Data-driven insights eliminate bias in performance evaluations and bonuses.',
    color: 'text-green-500',
    bg: 'bg-green-50',
  },
  {
    icon: Zap,
    title: 'Automated Tracking',
    desc: 'Save hundreds of hours monthly by automating attendance and KPIs.',
    color: 'text-yellow-500',
    bg: 'bg-yellow-50',
  },
  {
    icon: BarChart,
    title: 'AI-Driven Insights',
    desc: 'Make better management decisions with predictive analytics and trends.',
    color: 'text-purple-500',
    bg: 'bg-purple-50',
  },
  {
    icon: CheckCircle2,
    title: 'Verified Growth',
    desc: 'Track skill development with blockchain-verified employee badges.',
    color: 'text-cyan-500',
    bg: 'bg-cyan-50',
  },
];

const Benefits = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900"
          >
            Why Choose <span className="text-primary-500">RewardAI</span>?
          </motion.h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Transform your workplace culture with a system built for the modern workforce.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-[2rem] border border-gray-100 hover:shadow-xl transition-all group bg-gray-50/50"
            >
              <div className={`${benefit.bg} ${benefit.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <benefit.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {benefit.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
