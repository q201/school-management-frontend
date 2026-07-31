import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Users, GraduationCap, BookOpen, TrendingUp, BarChart3, School, Award, AlertTriangle } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useAuth();

  // Mock data - will be replaced with API calls
  const schoolData = {
    totalStudents: 1250,
    totalTeachers: 85,
    totalClasses: 45,
    schoolPerformance: 78,
    topPerformingClasses: [
      { name: 'Mathematics 12A', teacher: 'Dr. Smith', avgScore: 92 },
      { name: 'Physics 11B', teacher: 'Prof. Johnson', avgScore: 89 },
      { name: 'Chemistry 10A', teacher: 'Ms. Davis', avgScore: 87 }
    ],
    recentAlerts: [
      { type: 'warning', message: 'Low attendance in Class 9B', priority: 'medium' },
      { type: 'info', message: 'New teacher orientation scheduled', priority: 'low' },
      { type: 'urgent', message: 'Parent complaint requires attention', priority: 'high' }
    ]
  };

  const StatCard = ({ icon: Icon, title, value, change, color = 'primary' }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <div className={`p-3 rounded-lg bg-${color}-100`}>
            <Icon className={`w-6 h-6 text-${color}-600`} />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
          </div>
        </div>
        {change && (
          <div className={`text-sm font-medium ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {change > 0 ? '+' : ''}{change}%
          </div>
        )}
      </div>
    </div>
  );

  const AlertCard = ({ alert }) => {
    const getAlertColor = (type) => {
      switch (type) {
        case 'urgent': return 'red';
        case 'warning': return 'yellow';
        case 'info': return 'blue';
        default: return 'gray';
      }
    };

    const color = getAlertColor(alert.type);

    return (
      <div className={`p-3 rounded-lg bg-${color}-50 border border-${color}-200`}>
        <div className="flex items-center">
          <AlertTriangle className={`w-4 h-4 text-${color}-600 mr-2`} />
          <p className={`text-sm font-medium text-${color}-900`}>{alert.message}</p>
          <span className={`ml-auto text-xs px-2 py-1 rounded bg-${color}-100 text-${color}-700`}>
            {alert.priority}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
        <p className="text-gray-600 mt-1">School administration overview and system monitoring</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={Users} 
          title="Total Students" 
          value={schoolData.totalStudents.toLocaleString()} 
          change={3.2}
          color="primary" 
        />
        <StatCard 
          icon={GraduationCap} 
          title="Total Teachers" 
          value={schoolData.totalTeachers} 
          change={1.8}
          color="blue" 
        />
        <StatCard 
          icon={BookOpen} 
          title="Active Classes" 
          value={schoolData.totalClasses} 
          change={0}
          color="green" 
        />
        <StatCard 
          icon={BarChart3} 
          title="School Performance" 
          value={`${schoolData.schoolPerformance}%`} 
          change={2.1}
          color="purple" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Overview */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">School Performance Overview</h2>
          
          {/* Grade-wise Performance */}
          <div className="space-y-4">
            <h3 className="font-medium text-gray-700">Grade-wise Average Performance</h3>
            {[
              { grade: 'Grade 12', performance: 85, students: 180 },
              { grade: 'Grade 11', performance: 82, students: 195 },
              { grade: 'Grade 10', performance: 78, students: 210 },
              { grade: 'Grade 9', performance: 75, students: 225 },
              { grade: 'Grade 8', performance: 73, students: 240 },
              { grade: 'Grade 7', performance: 71, students: 200 }
            ].map((grade, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="font-medium text-gray-900">{grade.grade}</span>
                  <span className="text-sm text-gray-600">({grade.students} students)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${grade.performance >= 80 ? 'bg-green-500' : grade.performance >= 70 ? 'bg-yellow-500' : 'bg-red-500'}`}
                      style={{ width: `${grade.performance}%` }}
                    ></div>
                  </div>
                  <span className="font-medium text-gray-900 w-12">{grade.performance}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Alerts */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">System Alerts</h2>
          <div className="space-y-3">
            {schoolData.recentAlerts.map((alert, index) => (
              <AlertCard key={index} alert={alert} />
            ))}
          </div>
          
          <button className="w-full mt-4 px-4 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors">
            View All Alerts
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performing Classes */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Award className="w-5 h-5 text-yellow-600 mr-2" />
            Top Performing Classes
          </h2>
          <div className="space-y-3">
            {schoolData.topPerformingClasses.map((classData, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div>
                  <p className="font-medium text-yellow-900">{classData.name}</p>
                  <p className="text-sm text-yellow-600">Teacher: {classData.teacher}</p>
                </div>
                <span className="font-bold text-yellow-800">{classData.avgScore}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Teacher Performance Summary */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 text-green-600 mr-2" />
            Teacher Performance Summary
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <span className="text-green-800 font-medium">Excellent (90%+)</span>
              <span className="text-green-900 font-bold">25 teachers</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
              <span className="text-blue-800 font-medium">Good (80-89%)</span>
              <span className="text-blue-900 font-bold">45 teachers</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
              <span className="text-yellow-800 font-medium">Average (70-79%)</span>
              <span className="text-yellow-900 font-bold">12 teachers</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
              <span className="text-red-800 font-medium">Needs Support (70%)</span>
              <span className="text-red-900 font-bold">3 teachers</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Administrative Activity</h2>
        <div className="space-y-3">
          <div className="flex items-center p-3 bg-blue-50 rounded-lg">
            <School className="w-5 h-5 text-blue-600 mr-3" />
            <div>
              <p className="font-medium text-blue-900">New Student Enrollment</p>
              <p className="text-sm text-blue-600">15 new students enrolled this week</p>
            </div>
          </div>
          <div className="flex items-center p-3 bg-green-50 rounded-lg">
            <GraduationCap className="w-5 h-5 text-green-600 mr-3" />
            <div>
              <p className="font-medium text-green-900">Teacher Training Completed</p>
              <p className="text-sm text-green-600">Digital Learning Workshop - 30 teachers participated</p>
            </div>
          </div>
          <div className="flex items-center p-3 bg-purple-50 rounded-lg">
            <BarChart3 className="w-5 h-5 text-purple-600 mr-3" />
            <div>
              <p className="font-medium text-purple-900">Monthly Performance Report Generated</p>
              <p className="text-sm text-purple-600">Overall school performance up 2.1% from last month</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
