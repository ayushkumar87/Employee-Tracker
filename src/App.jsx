import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProfileProvider } from './context/ProfileContext';
import { AttendanceProvider } from './context/AttendanceContext';
import { PerformanceProvider } from './context/PerformanceContext';
import { RewardsProvider } from './context/RewardsContext';
import { AdminProvider } from './context/AdminContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import AIInsights from './components/AIInsights';
import AIToolsSection from './components/AIToolsSection';
import DashboardPreview from './components/DashboardPreview';
import Benefits from './components/Benefits';
import ProcessTimeline from './components/ProcessTimeline';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FutureRoadmap from './components/FutureRoadmap';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import AdminLayout from './components/admin/AdminLayout';
import AdminGuard from './components/admin/AdminGuard';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminOverview from './pages/admin/AdminOverview';
import AdminEmployeesPage from './pages/admin/AdminEmployeesPage';
import AdminAttendancePage from './pages/admin/AdminAttendancePage';
import AdminRewardsPage from './pages/admin/AdminRewardsPage';
import AdminPerformancePage from './pages/admin/AdminPerformancePage';
import AdminAIInsightsPage from './pages/admin/AdminAIInsightsPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';
import AdminBonusesPage from './pages/admin/AdminBonusesPage';
import AdminFeedbackPage from './pages/admin/AdminFeedbackPage';
import AdminCandidatesPage from './pages/admin/AdminCandidatesPage';
import AttendancePage from './pages/AttendancePage';
import ChatAssistant from './components/ChatAssistant';

const LandingPage = () => (
  <div className="min-h-screen bg-[#f8fafc] relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
      <div className="absolute top-[10%] left-[-10%] w-[40%] h-[40%] bg-primary-500/5 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
    </div>
    <Navbar />
    <main className="relative z-10">
      <Hero />
      <Features />
      <AIInsights />
      <AIToolsSection />
      <DashboardPreview />
      <Benefits />
      <ProcessTimeline />
      <FutureRoadmap />
      <Testimonials />
      <FAQ />
      <Contact />
    </main>
    <Footer />
  </div>
);

function App() {
  return (
    <AuthProvider>
      <AttendanceProvider>
        <PerformanceProvider>
          <RewardsProvider>
            <AdminProvider>
              <ProfileProvider>
                <Router>
                  <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/login" element={<AuthPage mode="login" />} />
                    <Route path="/register" element={<AuthPage mode="register" />} />
                    <Route path="/forgot-password" element={<AuthPage mode="forgot-password" />} />
                    <Route path="/otp" element={<AuthPage mode="otp" />} />

                    {/* Employee Dashboard */}
                    <Route path="/dashboard/*" element={<DashboardPage />} />

                    {/* Admin Login (public, outside guard) */}
                    <Route path="/admin/login" element={<AdminLoginPage />} />

                    {/* Protected Admin Routes */}
                    <Route path="/admin/*" element={
                      <AdminGuard>
                        <AdminLayout>
                          <Routes>
                            <Route path="/" element={<AdminOverview />} />
                            <Route path="/employees" element={<AdminEmployeesPage />} />
                            <Route path="/attendance" element={<AdminAttendancePage />} />
                            <Route path="/rewards" element={<AdminRewardsPage />} />
                            <Route path="/bonuses" element={<AdminBonusesPage />} />
                            <Route path="/feedback" element={<AdminFeedbackPage />} />
                            <Route path="/performance" element={<AdminPerformancePage />} />
                            <Route path="/ai-insights" element={<AdminAIInsightsPage />} />
                            <Route path="/candidates" element={<AdminCandidatesPage />} />
                            <Route path="/my-attendance" element={<AttendancePage />} />
                            <Route path="/settings" element={<AdminSettingsPage />} />
                          </Routes>
                        </AdminLayout>
                      </AdminGuard>
                    } />

                    <Route path="*" element={<Navigate to="/" />} />
                  </Routes>
                  <ChatAssistant />
                </Router>
              </ProfileProvider>
            </AdminProvider>
          </RewardsProvider>
        </PerformanceProvider>
      </AttendanceProvider>
    </AuthProvider>
  );
}

export default App;
