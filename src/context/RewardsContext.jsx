import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { useAttendance } from './AttendanceContext';
import { usePerformance } from './PerformanceContext';
import { getGeminiResponse } from '../services/geminiService';

const RewardsContext = createContext();

export const useRewards = () => useContext(RewardsContext);

export const RewardsProvider = ({ children }) => {
  const { records } = useAttendance();
  const { tasks, aiPerformanceData } = usePerformance();

  // Points & XP State
  const [rewardsState, setRewardsState] = useState(() => {
    const saved = localStorage.getItem('rewards_state');
    return saved ? JSON.parse(saved) : {
      points: 4850,
      xp: 750,
      level: 12,
      redeemedPoints: 1200,
      streak: 12,
      lastClaimedChallenge: null
    };
  });

  // Badges
  const [badges, setBadges] = useState([
    { id: 'b1', name: 'Perfect Week', icon: 'CheckCircle2', rarity: 'Common', unlocked: true, date: '2026-05-01' },
    { id: 'b2', name: 'Speed Demon', icon: 'Zap', rarity: 'Rare', unlocked: true, date: '2026-05-05' },
    { id: 'b3', name: 'Innovation Champ', icon: 'BrainCircuit', rarity: 'Epic', unlocked: false },
    { id: 'b4', name: 'Overtime Hero', icon: 'Clock', rarity: 'Legendary', unlocked: false },
  ]);

  // Marketplace Items
  const [marketplace] = useState([
    { id: 'm1', name: 'Amazon Gift Card', cost: 2000, category: 'Gift Cards', icon: 'Gift' },
    { id: 'm2', name: 'Extra Leave Day', cost: 5000, category: 'Benefits', icon: 'Calendar' },
    { id: 'm3', name: 'AI Master Course', cost: 3500, category: 'Learning', icon: 'Book' },
    { id: 'm4', name: 'Performance Bonus ($100)', cost: 10000, category: 'Cash', icon: 'DollarSign' },
  ]);

  // History
  const [history, setHistory] = useState([
    { id: 'h1', type: 'earn', amount: 50, desc: 'Completed Task: Auth Refactor', date: '2026-05-10' },
    { id: 'h2', type: 'redeem', amount: -500, desc: 'Redeemed: Coffee Voucher', date: '2026-05-08' },
  ]);

  useEffect(() => {
    localStorage.setItem('rewards_state', JSON.stringify(rewardsState));
  }, [rewardsState]);

  // Derived Levels
  const levelDetails = useMemo(() => {
    const levels = [
      'Beginner', 'Rising Star', 'Performer', 
      'Elite Contributor', 'Team Leader', 'Legendary'
    ];
    const levelIndex = Math.min(Math.floor(rewardsState.level / 5), levels.length - 1);
    const nextXp = (rewardsState.level + 1) * 100;
    const progress = (rewardsState.xp / nextXp) * 100;
    
    return {
      title: levels[levelIndex],
      progress,
      nextXp
    };
  }, [rewardsState.level, rewardsState.xp]);

  // AI Reward Insights
  const [rewardAI, setRewardAI] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);

  const fetchRewardAI = async () => {
    setLoadingAI(true);
    try {
      const data = {
        points: rewardsState.points,
        level: rewardsState.level,
        xp: rewardsState.xp,
        perfScore: aiPerformanceData.score,
        badges: badges.filter(b => b.unlocked).length
      };
      
      const prompt = `Act as an Employee Reward Strategist. Based on this data: ${JSON.stringify(data)}.
      Provide:
      1. A personalized reward recommendation from our marketplace (Amazon GC, Leave Day, Course, Bonus).
      2. A motivational message about their next level (${levelDetails.title}).
      3. A smart bonus recommendation.
      Format: JSON with keys: recommendation, motivation, bonus. Concise and premium tone.`;

      const response = await getGeminiResponse(prompt);
      const cleaned = response.replace(/```json|```/g, '').trim();
      setRewardAI(JSON.parse(cleaned));
    } catch (err) {
      setRewardAI({
        recommendation: "Amazon Gift Card - Perfect for your recent performance peak.",
        motivation: "You are only 250 XP away from becoming a Performer!",
        bonus: "Eligible for 1.2x multiplier on next sprint completion."
      });
    } finally {
      setLoadingAI(false);
    }
  };

  const redeemItem = (item) => {
    if (rewardsState.points >= item.cost) {
      setRewardsState(prev => ({
        ...prev,
        points: prev.points - item.cost,
        redeemedPoints: prev.redeemedPoints + item.cost
      }));
      setHistory(prev => [{
        id: Date.now(),
        type: 'redeem',
        amount: -item.cost,
        desc: `Redeemed: ${item.name}`,
        date: new Date().toLocaleDateString()
      }, ...prev]);
      return true;
    }
    return false;
  };

  return (
    <RewardsContext.Provider value={{
      ...rewardsState,
      levelDetails,
      badges,
      marketplace,
      history,
      rewardAI,
      loadingAI,
      fetchRewardAI,
      redeemItem,
      setRewardsState
    }}>
      {children}
    </RewardsContext.Provider>
  );
};
