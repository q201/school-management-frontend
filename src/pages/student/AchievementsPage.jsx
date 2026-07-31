import React, { useState, useEffect } from 'react';
import { Award, Star, Trophy, Target, Zap, BookOpen, CheckCircle, Clock, Lock, TrendingUp, Medal, Crown, Flame } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { grades } from '../../mocks/data/grades';
import { assignments } from '../../mocks/data/assignments';
import { attendance as attendanceData } from '../../mocks/data/attendance';

const AchievementsPage = () => {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const myGrades = grades.filter(g => g.studentId === user.id);
  const avgScore = myGrades.length ? Math.round(myGrades.reduce((s, g) => s + g.score, 0) / myGrades.length) : 0;
  const myAttendance = attendanceData.filter(a => a.studentId === user.id);
  const attendanceRate = myAttendance.length > 0
    ? Math.round((myAttendance.filter(a => a.status === 'present').length / myAttendance.length) * 100) : 0;
  const completedAssignments = assignments.filter(a =>
    a.submissions?.some(s => s.studentId === user.id && (s.status === 'graded' || s.status === 'submitted'))
  ).length;
  const hasA = myGrades.some(g => g.grade.startsWith('A'));
  const allA = myGrades.length > 0 && myGrades.every(g => g.grade.startsWith('A'));
  const highScore = myGrades.length ? Math.max(...myGrades.map(g => g.score)) : 0;

  // Define achievements
  const achievementList = [
    // Academic
    { id: 1, title: 'First Steps', description: 'Complete your first course', icon: BookOpen, category: 'academic',
      unlocked: myGrades.length > 0, progress: Math.min(myGrades.length, 1), maxProgress: 1, rarity: 'common', xp: 50 },
    { id: 2, title: 'Scholar', description: 'Achieve an A grade in any course', icon: Star, category: 'academic',
      unlocked: hasA, progress: hasA ? 1 : 0, maxProgress: 1, rarity: 'common', xp: 100 },
    { id: 3, title: 'Honor Roll', description: 'Maintain an A average across all courses', icon: Crown, category: 'academic',
      unlocked: allA, progress: myGrades.filter(g => g.grade.startsWith('A')).length, maxProgress: myGrades.length || 1, rarity: 'epic', xp: 500 },
    { id: 4, title: 'Perfect Score', description: 'Score 95% or above in a course', icon: Trophy, category: 'academic',
      unlocked: highScore >= 95, progress: highScore >= 95 ? 1 : 0, maxProgress: 1, rarity: 'rare', xp: 250 },
    { id: 5, title: 'Overachiever', description: 'Score above 90% average across all courses', icon: Zap, category: 'academic',
      unlocked: avgScore >= 90, progress: avgScore, maxProgress: 90, rarity: 'rare', xp: 300 },
    { id: 6, title: 'Subject Expert', description: 'Enroll in 4 or more courses', icon: BookOpen, category: 'academic',
      unlocked: myGrades.length >= 4, progress: myGrades.length, maxProgress: 4, rarity: 'uncommon', xp: 150 },

    // Attendance
    { id: 7, title: 'Present!', description: 'Attend your first class', icon: CheckCircle, category: 'attendance',
      unlocked: myAttendance.length > 0, progress: Math.min(myAttendance.length, 1), maxProgress: 1, rarity: 'common', xp: 25 },
    { id: 8, title: 'Regular', description: 'Maintain 80%+ attendance', icon: Clock, category: 'attendance',
      unlocked: attendanceRate >= 80, progress: attendanceRate, maxProgress: 80, rarity: 'common', xp: 100 },
    { id: 9, title: 'Never Miss', description: 'Achieve 95%+ attendance rate', icon: Flame, category: 'attendance',
      unlocked: attendanceRate >= 95, progress: attendanceRate, maxProgress: 95, rarity: 'rare', xp: 300 },
    { id: 10, title: 'Ironclad', description: 'Perfect 100% attendance', icon: Medal, category: 'attendance',
      unlocked: attendanceRate === 100, progress: attendanceRate, maxProgress: 100, rarity: 'legendary', xp: 1000 },

    // Assignments
    { id: 11, title: 'First Submission', description: 'Submit your first assignment', icon: Target, category: 'assignments',
      unlocked: completedAssignments > 0, progress: Math.min(completedAssignments, 1), maxProgress: 1, rarity: 'common', xp: 50 },
    { id: 12, title: 'Diligent', description: 'Complete 3 assignments', icon: CheckCircle, category: 'assignments',
      unlocked: completedAssignments >= 3, progress: completedAssignments, maxProgress: 3, rarity: 'uncommon', xp: 150 },
    { id: 13, title: 'Assignment Master', description: 'Complete 5 assignments', icon: Award, category: 'assignments',
      unlocked: completedAssignments >= 5, progress: completedAssignments, maxProgress: 5, rarity: 'rare', xp: 300 },
    { id: 14, title: 'Ace', description: 'Score 95%+ on an assignment', icon: Star, category: 'assignments',
      unlocked: assignments.some(a => a.submissions?.some(s => s.studentId === user.id && s.score >= 95)),
      progress: assignments.some(a => a.submissions?.some(s => s.studentId === user.id && s.score >= 95)) ? 1 : 0,
      maxProgress: 1, rarity: 'rare', xp: 250 },

    // Special
    { id: 15, title: 'Well-Rounded', description: 'Score 80%+ in 3 different subjects', icon: TrendingUp, category: 'special',
      unlocked: myGrades.filter(g => g.score >= 80).length >= 3, progress: myGrades.filter(g => g.score >= 80).length, maxProgress: 3, rarity: 'epic', xp: 500 },
    { id: 16, title: 'Legend', description: 'Unlock 10 achievements', icon: Crown, category: 'special',
      unlocked: false, progress: 0, maxProgress: 10, rarity: 'legendary', xp: 1000 },
  ];

  // Count unlocked for "Legend" achievement
  const unlockedCount = achievementList.filter(a => a.id !== 16 && a.unlocked).length;
  achievementList[achievementList.length - 1].progress = unlockedCount;
  achievementList[achievementList.length - 1].unlocked = unlockedCount >= 10;

  const totalXP = achievementList.filter(a => a.unlocked).reduce((sum, a) => sum + a.xp, 0);
  const level = Math.floor(totalXP / 500) + 1;
  const xpInLevel = totalXP % 500;
  const xpForNextLevel = 500;

  const categories = [
    { id: 'all', label: 'All', count: achievementList.length },
    { id: 'academic', label: 'Academic', count: achievementList.filter(a => a.category === 'academic').length },
    { id: 'attendance', label: 'Attendance', count: achievementList.filter(a => a.category === 'attendance').length },
    { id: 'assignments', label: 'Assignments', count: achievementList.filter(a => a.category === 'assignments').length },
    { id: 'special', label: 'Special', count: achievementList.filter(a => a.category === 'special').length },
  ];

  const filtered = selectedCategory === 'all'
    ? achievementList
    : achievementList.filter(a => a.category === selectedCategory);

  const getRarityStyle = (rarity) => {
    switch (rarity) {
      case 'common': return { bg: 'bg-gray-100', text: 'text-gray-600', border: 'border-gray-200', badge: 'bg-gray-200 text-gray-700' };
      case 'uncommon': return { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-200', badge: 'bg-green-100 text-green-700' };
      case 'rare': return { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200', badge: 'bg-blue-100 text-blue-700' };
      case 'epic': return { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200', badge: 'bg-purple-100 text-purple-700' };
      case 'legendary': return { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-200', badge: 'bg-amber-100 text-amber-700' };
      default: return { bg: 'bg-gray-100', text: 'text-gray-600', border: 'border-gray-200', badge: 'bg-gray-200 text-gray-700' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h1 className="text-2xl font-bold text-gray-900">Achievements</h1>
        <p className="text-gray-600 mt-1">Earn badges and track your milestones</p>
      </div>

      {/* Level & XP Card */}
      <div className="bg-gradient-to-r from-primary-600 via-primary-700 to-indigo-700 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <span className="text-2xl font-bold">{level}</span>
            </div>
            <div>
              <p className="text-primary-100 text-sm">Level {level}</p>
              <p className="text-xl font-bold">{totalXP} XP</p>
              <div className="flex items-center space-x-2 mt-2">
                <div className="w-40 bg-white/20 rounded-full h-2">
                  <div className="bg-white h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(xpInLevel / xpForNextLevel) * 100}%` }}></div>
                </div>
                <span className="text-xs text-primary-200">{xpInLevel}/{xpForNextLevel} XP</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-6">
              <div>
                <p className="text-3xl font-bold">{unlockedCount}</p>
                <p className="text-sm text-primary-200">Unlocked</p>
              </div>
              <div>
                <p className="text-3xl font-bold">{achievementList.length - unlockedCount}</p>
                <p className="text-sm text-primary-200">Locked</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-2">
        <div className="flex space-x-1 overflow-x-auto">
          {categories.map(cat => (
            <button key={cat.id} onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}>
              {cat.label}
              <span className={`ml-1.5 text-xs ${selectedCategory === cat.id ? 'text-primary-200' : 'text-gray-400'}`}>
                ({cat.count})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(achievement => {
          const Icon = achievement.icon;
          const rStyle = getRarityStyle(achievement.rarity);
          const progressPct = achievement.maxProgress > 0
            ? Math.min(Math.round((achievement.progress / achievement.maxProgress) * 100), 100)
            : 0;

          return (
            <div key={achievement.id}
              className={`relative rounded-lg border overflow-hidden transition-all duration-300 ${
                achievement.unlocked
                  ? `${rStyle.border} ${rStyle.bg} hover:shadow-md`
                  : 'border-gray-200 bg-gray-50 opacity-60'
              }`}>
              {/* Rarity indicator */}
              <div className={`h-1 ${
                achievement.rarity === 'common' ? 'bg-gray-300' :
                achievement.rarity === 'uncommon' ? 'bg-green-400' :
                achievement.rarity === 'rare' ? 'bg-blue-500' :
                achievement.rarity === 'epic' ? 'bg-purple-500' :
                'bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-400'
              }`}></div>

              <div className="p-4">
                <div className="flex items-start space-x-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    achievement.unlocked ? rStyle.bg : 'bg-gray-200'
                  }`}>
                    {achievement.unlocked
                      ? <Icon className={`w-6 h-6 ${rStyle.text}`} />
                      : <Lock className="w-6 h-6 text-gray-400" />
                    }
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className={`font-semibold ${achievement.unlocked ? 'text-gray-900' : 'text-gray-400'}`}>
                        {achievement.title}
                      </h3>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ${rStyle.badge}`}>
                        {achievement.rarity}
                      </span>
                    </div>
                    <p className={`text-sm mt-0.5 ${achievement.unlocked ? 'text-gray-600' : 'text-gray-400'}`}>
                      {achievement.description}
                    </p>

                    {/* Progress bar */}
                    <div className="mt-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-500">
                          {achievement.unlocked ? '✅ Completed' : `${achievement.progress}/${achievement.maxProgress}`}
                        </span>
                        <span className="text-xs font-medium text-primary-600">+{achievement.xp} XP</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div className={`h-1.5 rounded-full transition-all duration-700 ${
                          achievement.unlocked
                            ? achievement.rarity === 'legendary' ? 'bg-gradient-to-r from-amber-400 to-yellow-500' :
                              achievement.rarity === 'epic' ? 'bg-purple-500' :
                              achievement.rarity === 'rare' ? 'bg-blue-500' :
                              achievement.rarity === 'uncommon' ? 'bg-green-500' : 'bg-gray-500'
                            : 'bg-gray-300'
                        }`} style={{ width: `${progressPct}%` }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AchievementsPage;
