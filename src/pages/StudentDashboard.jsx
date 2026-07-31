import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { BookOpen, TrendingUp, Award, Calendar, BarChart3, Target } from 'lucide-react';

const StudentDashboard = () => {
  const { user } = useAuth();

  // Mock data - will be replaced with API calls
  const studentData = {
    currentGrade: 'A-',
    totalSubjects: 6,
    completedAssignments: 12,
    upcomingExams: 3,
    strongSubjects: ['Mathematics', 'Physics'],
    weakSubjects: ['Chemistry', 'English'],
    recentScores: [85, 92, 78, 88, 95]
  };

  const StatCard = ({ icon: Icon, title, value, color = 'primary' }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center">
        <div className={`p-3 rounded-lg bg-${color}-100`}>
          <Icon className={`w-6 h-6 text-${color}-600`} />
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  );

  const SubjectCard = ({ subject, score, trend }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-gray-900">{subject}</h3>
        <span className={`text-sm font-medium ${score >= 80 ? 'text-green-600' : score >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
          {score}%
        </span>
      </div>
      <div className="mt-2 flex items-center">
        <div className="flex-1 bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full ${score >= 80 ? 'bg-green-500' : score >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
            style={{ width: `${score}%` }}
          ></div>
        </div>
        <span className={`ml-2 text-xs ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
          {trend === 'up' ? '↗' : '↘'}
        </span>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
        <p className="text-gray-600 mt-1">Here's your academic progress overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={BarChart3} 
          title="Current Grade" 
          value={studentData.currentGrade} 
          color="primary" 
        />
        <StatCard 
          icon={BookOpen} 
          title="Total Subjects" 
          value={studentData.totalSubjects} 
          color="blue" 
        />
        <StatCard 
          icon={Target} 
          title="Assignments Done" 
          value={studentData.completedAssignments} 
          color="green" 
        />
        <StatCard 
          icon={Calendar} 
          title="Upcoming Exams" 
          value={studentData.upcomingExams} 
          color="orange" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Overview */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Subject Performance</h2>
          <div className="space-y-4">
            <SubjectCard subject="Mathematics" score={92} trend="up" />
            <SubjectCard subject="Physics" score={88} trend="up" />
            <SubjectCard subject="Chemistry" score={75} trend="down" />
            <SubjectCard subject="English" score={82} trend="up" />
            <SubjectCard subject="Biology" score={79} trend="down" />
            <SubjectCard subject="History" score={85} trend="up" />
          </div>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="space-y-6">
          {/* Strong Subjects */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Award className="w-5 h-5 text-green-600 mr-2" />
              Strong Subjects
            </h2>
            <div className="space-y-2">
              {studentData.strongSubjects.map((subject) => (
                <div key={subject} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="font-medium text-green-800">{subject}</span>
                  <TrendingUp className="w-4 h-4 text-green-600" />
                </div>
              ))}
            </div>
          </div>

          {/* Areas for Improvement */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Target className="w-5 h-5 text-orange-600 mr-2" />
              Areas for Improvement
            </h2>
            <div className="space-y-2">
              {studentData.weakSubjects.map((subject) => (
                <div key={subject} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <span className="font-medium text-orange-800">{subject}</span>
                  <span className="text-xs text-orange-600 bg-orange-100 px-2 py-1 rounded">
                    Focus needed
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-3">
          <div className="flex items-center p-3 bg-blue-50 rounded-lg">
            <BookOpen className="w-5 h-5 text-blue-600 mr-3" />
            <div>
              <p className="font-medium text-blue-900">Mathematics Assignment Submitted</p>
              <p className="text-sm text-blue-600">Score: 95% - Excellent work!</p>
            </div>
          </div>
          <div className="flex items-center p-3 bg-green-50 rounded-lg">
            <Award className="w-5 h-5 text-green-600 mr-3" />
            <div>
              <p className="font-medium text-green-900">Physics Test Completed</p>
              <p className="text-sm text-green-600">Score: 88% - Great improvement!</p>
            </div>
          </div>
          <div className="flex items-center p-3 bg-yellow-50 rounded-lg">
            <Calendar className="w-5 h-5 text-yellow-600 mr-3" />
            <div>
              <p className="font-medium text-yellow-900">Chemistry Exam Scheduled</p>
              <p className="text-sm text-yellow-600">Date: Tomorrow at 10:00 AM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
