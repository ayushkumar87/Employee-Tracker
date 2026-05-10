import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Users, Award, Settings, Bell, Search, Star } from 'lucide-react';

const DashboardPreview = () => {
  return (
    <section id="dashboard" className="section-padding bg-[#f1f5f9]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900"
          >
            Management <span className="gradient-text">Dashboard</span>
          </motion.h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            A beautiful, intuitive interface designed for both employees and HR managers.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-gray-200"
        >
          {/* Dashboard Header */}
          <div className="bg-gray-50 border-b border-gray-200 px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-white border border-gray-200 rounded-lg">
                <Search size={14} className="text-gray-400" />
                <input type="text" placeholder="Search analytics..." className="text-xs bg-transparent border-none outline-none" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Bell size={18} className="text-gray-400" />
              <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-white text-xs font-bold">
                JD
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row h-[500px]">
            {/* Sidebar */}
            <div className="w-full md:w-64 bg-gray-50 border-r border-gray-200 p-6 hidden md:block">
              <div className="flex flex-col gap-2">
                {[
                  { icon: Layout, label: 'Overview', active: true },
                  { icon: Users, label: 'Employee List', active: false },
                  { icon: Award, label: 'Rewards Hub', active: false },
                  { icon: Settings, label: 'System Settings', active: false },
                ].map((item, i) => (
                  <div 
                    key={i} 
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors cursor-pointer ${
                      item.active ? 'bg-primary-500 text-white shadow-lg shadow-primary-200' : 'text-gray-500 hover:bg-gray-200'
                    }`}
                  >
                    <item.icon size={18} />
                    <span className="text-sm font-semibold">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Main Content Mockup */}
            <div className="flex-1 p-8 bg-white overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {[
                  { label: 'Total Rewards', value: '1,284', color: 'bg-blue-50' },
                  { label: 'Active Tasks', value: '42', color: 'bg-purple-50' },
                  { label: 'Avg Rating', value: '4.9', color: 'bg-amber-50' },
                ].map((stat, i) => (
                  <div key={stat.label} className={`${stat.color} p-6 rounded-2xl border border-gray-100`}>
                    <div className="text-gray-500 text-xs font-bold uppercase mb-1">{stat.label}</div>
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  </div>
                ))}
              </div>

              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-6">
                  <h4 className="font-bold text-gray-900">Recent Achievements</h4>
                  <button className="text-xs text-primary-500 font-bold">View All</button>
                </div>
                <div className="flex flex-col gap-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-yellow-50 flex items-center justify-center text-yellow-600">
                          <Star size={20} fill="currentColor" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-gray-900">Excellence Badge Awarded</div>
                          <div className="text-xs text-gray-400">Awarded to Sarah Miller for Q1 Performance</div>
                        </div>
                      </div>
                      <div className="text-xs font-bold text-gray-400">2h ago</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DashboardPreview;
