import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, BarChart3, Palette, Code2, ArrowRight } from 'lucide-react';

const tools = [
  {
    icon: MessageSquare,
    name: 'Microsoft Copilot',
    tag: 'Intelligent HR Assistant',
    description: 'Natural language queries to analyze reward eligibility, attendance patterns, and performance data — powered by Microsoft Copilot.',
    metrics: [{ label: 'Queries/Day', value: '1.2k' }, { label: 'Accuracy', value: '97%' }, { label: 'Time Saved', value: '4h' }],
    gradient: 'from-blue-600 to-indigo-700',
    light: 'bg-blue-50',
    textColor: 'text-blue-700',
  },
  {
    icon: BarChart3,
    name: 'Power BI',
    tag: 'Visual Analytics Reports',
    description: 'Rich, interactive dashboards for attendance trends, reward distribution, and KPI tracking — surfaced directly in the app.',
    metrics: [{ label: 'Reports', value: '24' }, { label: 'Data Points', value: '50k' }, { label: 'Refresh', value: 'Live' }],
    gradient: 'from-yellow-500 to-orange-600',
    light: 'bg-yellow-50',
    textColor: 'text-yellow-700',
  },
  {
    icon: Palette,
    name: 'Canva AI',
    tag: 'Reward Design Automation',
    description: 'Auto-generate branded reward certificates, achievement badges, and recognition cards with Canva AI design engine.',
    metrics: [{ label: 'Templates', value: '80+' }, { label: 'Generated', value: '340' }, { label: 'Format', value: 'PDF' }],
    gradient: 'from-pink-500 to-rose-600',
    light: 'bg-pink-50',
    textColor: 'text-pink-700',
  },
  {
    icon: Code2,
    name: 'Python / ML Models',
    tag: 'Predictive Intelligence',
    description: 'Scikit-learn & TensorFlow models predict performance scores, detect burnout risks, and recommend fair reward distributions.',
    metrics: [{ label: 'Model Accuracy', value: '94%' }, { label: 'Alerts', value: 'Real-time' }, { label: 'Retrain', value: 'Weekly' }],
    gradient: 'from-emerald-500 to-teal-600',
    light: 'bg-emerald-50',
    textColor: 'text-emerald-700',
  },
];

const AIToolsSection = () => {
  return (
    <section id="ai-tools" className="section-padding bg-[#f8fafc]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-indigo-600 font-bold tracking-wider uppercase text-sm"
          >AI Tools Integration</motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mt-3 text-gray-900"
          >
            Built on <span className="gradient-text">4 AI Platforms</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            className="text-gray-600 mt-4 max-w-2xl mx-auto"
          >
            Our reward system integrates Microsoft Copilot, Power BI, Canva AI, and Python ML Models to deliver fair, data-driven, and efficient reward decisions.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {tools.map((tool, i) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all overflow-hidden group"
              >
                <div className={`bg-gradient-to-br ${tool.gradient} p-8 text-white relative overflow-hidden`}>
                  <div className="relative z-10 flex items-start justify-between">
                    <div>
                      <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-sm border border-white/20">
                        <Icon size={28} />
                      </div>
                      <p className="text-xs font-black uppercase tracking-widest opacity-70 mb-1">{tool.tag}</p>
                      <h3 className="text-2xl font-black">{tool.name}</h3>
                    </div>
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-white/20 transition-all">
                      <ArrowRight size={18} />
                    </div>
                  </div>
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                </div>

                <div className="p-8">
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{tool.description}</p>
                  <div className="grid grid-cols-3 gap-4">
                    {tool.metrics.map((m, j) => (
                      <div key={j} className={`${tool.light} rounded-2xl p-4 text-center`}>
                        <p className={`text-xl font-black ${tool.textColor}`}>{m.value}</p>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{m.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AIToolsSection;
