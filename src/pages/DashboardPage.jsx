import React from 'react';
import { motion } from 'framer-motion';
import { Routes, Route } from 'react-router-dom';
import DashboardNavbar from '../components/dashboard/DashboardNavbar';
import StatsGrid from '../components/dashboard/StatsGrid';
import AIInsights from '../components/dashboard/AIInsights';
import AttendanceModule from '../components/dashboard/AttendanceModule';
import PerformanceSection from '../components/dashboard/PerformanceSection';
import RewardsGamification from '../components/dashboard/RewardsGamification';
import FeedbackSentiment from '../components/dashboard/FeedbackSentiment';
import AttendancePage from './AttendancePage';
import PerformancePage from './PerformancePage';
import RewardsPage from './RewardsPage';
import LeaderboardPage from './LeaderboardPage';
import AIInsightsPage from './AIInsightsPage';
import FeedbackPage from './FeedbackPage';
import BonusesPage from './BonusesPage';
import GamificationPage from './GamificationPage';
import AIToolsPage from './AIToolsPage';
import { Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const DashboardOverview = () => {
  const { user } = useAuth();
  const firstName = user?.name ? user.name.split(' ')[0] : 'there';

  return (
  <div className="space-y-8">
    {/* Header Section */}
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
    >
      <div>
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
          Welcome Back, <span className="text-emerald-600">{firstName}!</span>
        </h1>
        <p className="text-gray-500 mt-2 flex items-center gap-2">
          <Sparkles className="text-amber-400" size={18} />
          "Your hard work today is the foundation for your rewards tomorrow."
        </p>
      </div>
      
      <div className="flex items-center gap-3">
        <div className="text-right hidden md:block">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Current Level</p>
          <p className="text-sm font-bold text-gray-900">Level 12 • Gold Member</p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white shadow-lg shadow-amber-500/20">
          <span className="text-xl font-bold">12</span>
        </div>
      </div>
    </motion.div>

    <StatsGrid />

    <section>
      <div className="flex items-center gap-2 mb-6">
        <div className="w-1 h-6 bg-emerald-500 rounded-full"></div>
        <h2 className="text-2xl font-bold text-gray-900">Performance & Insights</h2>
      </div>
      <AIInsights />
      <PerformanceSection />
    </section>

    <section>
      <div className="flex items-center gap-2 mb-6">
        <div className="w-1 h-6 bg-blue-500 rounded-full"></div>
        <h2 className="text-2xl font-bold text-gray-900">Attendance Tracker</h2>
      </div>
      <AttendanceModule />
    </section>

    <section>
      <div className="flex items-center gap-2 mb-6">
        <div className="w-1 h-6 bg-amber-500 rounded-full"></div>
        <h2 className="text-2xl font-bold text-gray-900">Rewards & Achievements</h2>
      </div>
      <RewardsGamification />
    </section>

    <section>
      <div className="flex items-center gap-2 mb-6">
        <div className="w-1 h-6 bg-indigo-500 rounded-full"></div>
        <h2 className="text-2xl font-bold text-gray-900">Feedback Analytics</h2>
      </div>
      <FeedbackSentiment />
    </section>
    </div>
  );
};

const DashboardPage = () => {
  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <DashboardNavbar />
      
      <main className="pt-28 pb-12 px-4 md:px-6 max-w-[1600px] mx-auto">
        <Routes>
          <Route path="/" element={<DashboardOverview />} />
          <Route path="/attendance" element={<AttendancePage />} />
          <Route path="/performance" element={<PerformancePage />} />
          <Route path="/rewards" element={<RewardsPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/ai-insights" element={<AIInsightsPage />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/bonuses" element={<BonusesPage />} />
          <Route path="/gamification" element={<GamificationPage />} />
          <Route path="/ai-tools" element={<AIToolsPage />} />
        </Routes>
      </main>
    </div>
  );
};

export default DashboardPage;
