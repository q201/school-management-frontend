import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Users, BookOpen, TrendingUp, Calendar, BarChart3, Award } from 'lucide-react';

const TeacherDashboard = () => {
  const { user } = useAuth();

  // Mock data - will be replaced with API calls
  const teacherData = {
    totalClasses: 4,
    totalStudents: 120,
    averagePerformance: 82,
    upcomingClasses: 6,
    classes: [
      { name: 'Mathematics 10A', students: 30, avgScore: 85, trend: 'up' },
      { name: 'Mathematics 10B', students: 28, avgScore: 78, trend: 'down' },
      { name: 'Advanced Math 11', students: 25, avgScore: 92, trend: 'up' },
      { name: 'Calculus 12', students: 22, avgScore: 88, trend: 'up' }
    ]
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

  const ClassCard = ({ className, students, avgScore, trend }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">{className}</h3>
        <span className={`text-sm font-medium ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
          {trend === 'up' ? '↗' : '↘'}
        </span>
      </div>
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-sm text-gray-600">Students</span>
          <span className="font-medium">{students}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-gray-600">Average Score</span>
          <span className={`font-medium ${avgScore >= 80 ? 'text-green-600' : avgScore >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
            {avgScore}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full ${avgScore >= 80 ? 'bg-green-500' : avgScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
            style={{ width: `${avgScore}%` }}
          ></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
        <p className="text-gray-600 mt-1">Here's your teaching overview and class performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={BookOpen} 
          title="Total Classes" 
          value={teacherData.totalClasses} 
          color="primary" 
        />
        <StatCard 
          icon={Users} 
          title="Total Students" 
          value={teacherData.totalStudents} 
          color="blue" 
        />
        <StatCard 
          icon={BarChart3} 
          title="Avg Performance" 
          value={`${teacherData.averagePerformance}%`} 
          color="green" 
        />
        <StatCard 
          icon={Calendar} 
          title="Upcoming Classes" 
          value={teacherData.upcomingClasses} 
          color="orange" 
        />
      </div>

      {/* Classes Overview */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">My Classes Performance</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {teacherData.classes.map((classData, index) => (
            <ClassCard
              key={index}
              className={classData.name}
              students={classData.students}
              avgScore={classData.avgScore}
              trend={classData.trend}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performers */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Award className="w-5 h-5 text-yellow-600 mr-2" />
            Top Performing Students
          </h2>
          <div className="space-y-3">
            {[
              { name: 'Alice Johnson', class: 'Math 10A', score: 98 },
              { name: 'Bob Smith', class: 'Advanced Math 11', score: 96 },
              { name: 'Carol Davis', class: 'Calculus 12', score: 94 },
              { name: 'David Wilson', class: 'Math 10B', score: 92 }
            ].map((student, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div>
                  <p className="font-medium text-yellow-900">{student.name}</p>
                  <p className="text-sm text-yellow-600">{student.class}</p>
                </div>
                <span className="font-bold text-yellow-800">{student.score}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Students Needing Attention */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 text-red-600 mr-2" />
            Students Needing Attention
          </h2>
          <div className="space-y-3">
            {[
              { name: 'Emma Brown', class: 'Math 10B', score: 58, issue: 'Low attendance' },
              { name: 'Frank Miller', class: 'Math 10A', score: 62, issue: 'Missing assignments' },
              { name: 'Grace Lee', class: 'Calculus 12', score: 65, issue: 'Struggling with concepts' }
            ].map((student, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                <div>
                  <p className="font-medium text-red-900">{student.name}</p>
                  <p className="text-sm text-red-600">{student.class} - {student.issue}</p>
                </div>
                <span className="font-bold text-red-800">{student.score}%</span>
              </div>
            ))}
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
              <p className="font-medium text-blue-900">Assignment Graded: Algebra Test</p>
              <p className="text-sm text-blue-600">Math 10A - Average score: 85%</p>
            </div>
          </div>
          <div className="flex items-center p-3 bg-green-50 rounded-lg">
            <Users className="w-5 h-5 text-green-600 mr-3" />
            <div>
              <p className="font-medium text-green-900">Class Performance Improved</p>
              <p className="text-sm text-green-600">Advanced Math 11 - Up 5% this month</p>
            </div>
          </div>
          <div className="flex items-center p-3 bg-yellow-50 rounded-lg">
            <Calendar className="w-5 h-5 text-yellow-600 mr-3" />
            <div>
              <p className="font-medium text-yellow-900">Upcoming Parent-Teacher Meeting</p>
              <p className="text-sm text-yellow-600">Tomorrow at 3:00 PM - Math 10B parents</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
