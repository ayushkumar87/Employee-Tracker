import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { useAttendance } from './AttendanceContext';
import { getGeminiResponse } from '../services/geminiService';

const PerformanceContext = createContext();

export const usePerformance = () => useContext(PerformanceContext);

export const PerformanceProvider = ({ children }) => {
  const { records, getAttendanceStats } = useAttendance();

  // Tasks State
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('performance_tasks');
    return saved ? JSON.parse(saved) : [
      { id: 1, title: 'Refactor Auth Service', status: 'Completed', efficiency: 95, timeTaken: '4h', date: new Date().toLocaleDateString() },
      { id: 2, title: 'Implement Gemini API', status: 'In Progress', efficiency: 88, timeTaken: '2h', date: new Date().toLocaleDateString() },
      { id: 3, title: 'Database Optimization', status: 'Pending', efficiency: 0, timeTaken: '0h', date: new Date().toLocaleDateString() },
    ];
  });

  // Mood & Energy State
  const [moodEnergy, setMoodEnergy] = useState({
    stress: 24, // 0-100
    motivation: 88,
    energy: 75,
    burnoutRisk: 'Low',
    mood: 'Energetic'
  });

  // Achievements
  const [achievements, setAchievements] = useState([
    { id: 1, title: 'First Check-in', date: '2026-05-01', icon: 'Zap' },
    { id: 2, title: 'Punctuality Master', date: '2026-05-05', icon: 'Target' },
  ]);

  useEffect(() => {
    localStorage.setItem('performance_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // AI Performance Score Engine
  const aiPerformanceData = useMemo(() => {
    const stats = getAttendanceStats();
    const completedTasks = tasks.filter(t => t.status === 'Completed');
    const taskCompletionRate = (completedTasks.length / tasks.length) * 100;
    
    // Complex score calculation
    const attendanceWeight = parseFloat(stats.percentage) * 0.4;
    const taskWeight = taskCompletionRate * 0.4;
    const energyWeight = moodEnergy.energy * 0.2;
    
    const baseScore = attendanceWeight + taskWeight + energyWeight;
    const confidence = 94 + Math.random() * 5; // Simulated AI confidence
    
    return {
      score: Math.round(baseScore) || 75,
      confidence: confidence.toFixed(1),
      growth: '+12.4%',
      weeklyChange: [72, 75, 78, 74, 82, 85, baseScore || 75]
    };
  }, [tasks, records, moodEnergy]);

  // Performance DNA Profile
  const dnaProfile = useMemo(() => ({
    leadership: 82,
    innovation: 91,
    teamwork: 88,
    communication: 95,
    consistency: parseFloat(getAttendanceStats().percentage) || 85
  }), [records]);

  // AI Insights Fetching
  const [aiInsights, setAiInsights] = useState(null);
  const [loadingInsights, setLoadingInsights] = useState(false);

  const fetchPerformanceInsights = async () => {
    setLoadingInsights(true);
    try {
      const dataStr = JSON.stringify({
        score: aiPerformanceData.score,
        dna: dnaProfile,
        tasks: tasks.slice(0, 5),
        mood: moodEnergy
      });
      
      const prompt = `Act as an Enterprise AI Performance Analyst. Based on this employee data: ${dataStr}. 
      Provide 3 futuristic insights:
      1. A personalized improvement suggestion.
      2. A productivity tip based on their energy.
      3. A promotion or reward recommendation.
      Format: JSON array of strings. Keep them concise and professional.`;

      const response = await getGeminiResponse(prompt);
      const cleaned = response.replace(/```json|```/g, '').trim();
      setAiInsights(JSON.parse(cleaned));
    } catch (err) {
      setAiInsights([
        "Focus on maintaining your high consistency score.",
        "Your teamwork is exceptional; consider leading the next sprint.",
        "Energy levels are high, perfect time for deep work tasks."
      ]);
    } finally {
      setLoadingInsights(false);
    }
  };

  const addTask = (title) => {
    const newTask = {
      id: Date.now(),
      title,
      status: 'Pending',
      efficiency: 0,
      timeTaken: '0h',
      date: new Date().toLocaleDateString()
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTaskStatus = (id) => {
    const updated = tasks.map(t => {
      if (t.id === id) {
        const nextStatus = t.status === 'Pending' ? 'In Progress' : t.status === 'In Progress' ? 'Completed' : 'Pending';
        return { 
          ...t, 
          status: nextStatus,
          efficiency: nextStatus === 'Completed' ? 90 + Math.floor(Math.random() * 10) : t.efficiency,
          timeTaken: nextStatus === 'Completed' ? `${Math.floor(Math.random() * 5) + 1}h` : t.timeTaken
        };
      }
      return t;
    });
    setTasks(updated);
  };

  return (
    <PerformanceContext.Provider value={{
      tasks,
      setTasks,
      addTask,
      toggleTaskStatus,
      moodEnergy,
      setMoodEnergy,
      achievements,
      aiPerformanceData,
      dnaProfile,
      aiInsights,
      loadingInsights,
      fetchPerformanceInsights
    }}>
      {children}
    </PerformanceContext.Provider>
  );
};
