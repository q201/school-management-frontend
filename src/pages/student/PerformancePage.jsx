import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, TrendingDown, Award, BookOpen, Target, ArrowUp, ArrowDown, Star, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, PieChart, Pie, Cell, Legend } from 'recharts';
import { useAuth } from '../../contexts/AuthContext';
import courseService from '../../mocks/services/courseService';
import { grades } from '../../mocks/data/grades';
import { assignments } from '../../mocks/data/assignments';
import { attendance as attendanceData } from '../../mocks/data/attendance';

const COLORS = ['#2563eb', '#16a34a', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899'];

const PerformancePage = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await courseService.getAllCourses();
      setCourses(data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const myGrades = grades.filter(g => g.studentId === user.id);

  // GPA Calculation
  const calcGPA = (gradeList) => {
    if (!gradeList.length) return 0;
    const totalWeighted = gradeList.reduce((sum, g) => {
      const points = g.score >= 93 ? 4.0 : g.score >= 90 ? 3.7 : g.score >= 87 ? 3.3 :
        g.score >= 83 ? 3.0 : g.score >= 80 ? 2.7 : g.score >= 77 ? 2.3 :
        g.score >= 73 ? 2.0 : g.score >= 70 ? 1.7 : 1.0;
      return sum + points * g.credits;
    }, 0);
    const totalCredits = gradeList.reduce((sum, g) => sum + g.credits, 0);
    return totalCredits > 0 ? (totalWeighted / totalCredits).toFixed(2) : '0.00';
  };

  const gpa = calcGPA(myGrades);
  const avgScore = myGrades.length ? Math.round(myGrades.reduce((s, g) => s + g.score, 0) / myGrades.length) : 0;
  const totalCredits = myGrades.reduce((s, g) => s + g.credits, 0);
  const highestScore = myGrades.length ? Math.max(...myGrades.map(g => g.score)) : 0;
  const lowestScore = myGrades.length ? Math.min(...myGrades.map(g => g.score)) : 0;

  // Course performance bar chart
  const courseScores = myGrades.map(g => {
    const course = courses.find(c => c.id === g.courseId);
    return {
      name: (course?.name || g.courseName || '').length > 12
        ? (course?.name || g.courseName || '').substring(0, 12) + '...'
        : (course?.name || g.courseName || ''),
      score: g.score,
      grade: g.grade,
      fullName: course?.name || g.courseName || ''
    };
  });

  // Radar chart - skills breakdown
  const radarData = myGrades.map(g => {
    const course = courses.find(c => c.id === g.courseId);
    return {
      subject: course?.department || 'Unknown',
      score: g.score,
      fullMark: 100
    };
  });

  // Grade distribution pie
  const myGradeDistribution = (() => {
    const dist = {};
    myGrades.forEach(g => { dist[g.grade] = (dist[g.grade] || 0) + 1; });
    return Object.entries(dist).map(([name, value]) => ({ name, value }));
  })();

  // Attendance stats
  const myAttendance = attendanceData.filter(a => a.studentId === user.id);
  const attendanceRate = myAttendance.length > 0
    ? Math.round((myAttendance.filter(a => a.status === 'present').length / myAttendance.length) * 100) : 100;

  // Assignment stats
  const myAssignments = assignments.filter(a =>
    a.submissions?.some(s => s.studentId === user.id)
  );
  const completedAssignments = myAssignments.filter(a =>
    a.submissions?.some(s => s.studentId === user.id && (s.status === 'graded' || s.status === 'submitted'))
  ).length;
  const avgAssignmentScore = (() => {
    const scored = [];
    assignments.forEach(a => {
      const sub = a.submissions?.find(s => s.studentId === user.id && s.status === 'graded');
      if (sub) scored.push((sub.score / a.totalPoints) * 100);
    });
    return scored.length ? Math.round(scored.reduce((s, v) => s + v, 0) / scored.length) : 0;
  })();

  // Performance level
  const getPerformanceLevel = () => {
    if (avgScore >= 95) return { label: 'Outstanding', icon: '🌟', color: 'text-yellow-600', bg: 'bg-yellow-50' };
    if (avgScore >= 90) return { label: 'Excellent', icon: '⭐', color: 'text-green-600', bg: 'bg-green-50' };
    if (avgScore >= 85) return { label: 'Very Good', icon: '👍', color: 'text-blue-600', bg: 'bg-blue-50' };
    if (avgScore >= 75) return { label: 'Good', icon: '📚', color: 'text-indigo-600', bg: 'bg-indigo-50' };
    return { label: 'Needs Improvement', icon: '📖', color: 'text-orange-600', bg: 'bg-orange-50' };
  };

  const perfLevel = getPerformanceLevel();

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Performance</h1>
            <p className="text-gray-600 mt-1">Track your academic progress and achievements</p>
          </div>
          <div className={`${perfLevel.bg} px-4 py-2 rounded-xl flex items-center space-x-2`}>
            <span className="text-xl">{perfLevel.icon}</span>
            <span className={`font-semibold ${perfLevel.color}`}>{perfLevel.label}</span>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg p-5 text-white">
          <Star className="w-6 h-6 text-primary-200 mb-2" />
          <p className="text-3xl font-bold">{gpa}</p>
          <p className="text-sm text-primary-100 mt-1">GPA</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
          <TrendingUp className="w-6 h-6 text-green-500 mb-2" />
          <p className="text-3xl font-bold text-gray-900">{avgScore}%</p>
          <p className="text-sm text-gray-500 mt-1">Average</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
          <ArrowUp className="w-6 h-6 text-emerald-500 mb-2" />
          <p className="text-3xl font-bold text-gray-900">{highestScore}%</p>
          <p className="text-sm text-gray-500 mt-1">Best Score</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
          <Target className="w-6 h-6 text-blue-500 mb-2" />
          <p className="text-3xl font-bold text-gray-900">{attendanceRate}%</p>
          <p className="text-sm text-gray-500 mt-1">Attendance</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
          <Award className="w-6 h-6 text-purple-500 mb-2" />
          <p className="text-3xl font-bold text-gray-900">{totalCredits}</p>
          <p className="text-sm text-gray-500 mt-1">Credits</p>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Score by Course */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Score by Course</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={courseScores} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6b7280' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#6b7280' }} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                  formatter={(value, name, props) => [`${value}% (${props.payload.grade})`, 'Score']}
                  labelFormatter={(label) => courseScores.find(c => c.name === label)?.fullName || label} />
                <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                  {courseScores.map((entry, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skills Radar */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Skills Profile</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#6b7280' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                <Radar name="Score" dataKey="score" stroke="#2563eb" fill="#2563eb" fillOpacity={0.3} strokeWidth={2} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Grade Distribution */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Grade Distribution</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={myGradeDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value" label={({ name, value }) => `${name} (${value})`}>
                  {myGradeDistribution.map((entry, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Course Details Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 lg:col-span-2">
          <h3 className="font-semibold text-gray-900 mb-4">Course-wise Breakdown</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left text-xs font-medium text-gray-500 uppercase pb-3">Course</th>
                  <th className="text-center text-xs font-medium text-gray-500 uppercase pb-3">Score</th>
                  <th className="text-center text-xs font-medium text-gray-500 uppercase pb-3">Grade</th>
                  <th className="text-center text-xs font-medium text-gray-500 uppercase pb-3">Credits</th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase pb-3">Progress</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {myGrades.map(g => {
                  const course = courses.find(c => c.id === g.courseId);
                  return (
                    <tr key={g.id} className="hover:bg-gray-50">
                      <td className="py-3">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                            <BookOpen className="w-4 h-4 text-primary-600" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{course?.name || g.courseName}</p>
                            <p className="text-xs text-gray-500">{g.semester}</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-center py-3">
                        <span className={`text-sm font-bold ${g.score >= 90 ? 'text-green-600' : g.score >= 80 ? 'text-blue-600' : 'text-yellow-600'}`}>
                          {g.score}%
                        </span>
                      </td>
                      <td className="text-center py-3">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          g.grade.startsWith('A') ? 'bg-green-100 text-green-700' :
                          g.grade.startsWith('B') ? 'bg-blue-100 text-blue-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>{g.grade}</span>
                      </td>
                      <td className="text-center py-3 text-sm text-gray-600">{g.credits}</td>
                      <td className="py-3">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div className={`h-2 rounded-full ${g.score >= 90 ? 'bg-green-500' : g.score >= 80 ? 'bg-blue-500' : 'bg-yellow-500'}`}
                            style={{ width: `${g.score}%` }}></div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Assignment Performance */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Assignment Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-50 rounded-xl p-5 text-center">
            <Zap className="w-8 h-8 text-primary-500 mx-auto mb-2" />
            <p className="text-3xl font-bold text-gray-900">{completedAssignments}</p>
            <p className="text-sm text-gray-500 mt-1">Completed</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-5 text-center">
            <Target className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <p className="text-3xl font-bold text-gray-900">{avgAssignmentScore}%</p>
            <p className="text-sm text-gray-500 mt-1">Avg Assignment Score</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-5 text-center">
            <TrendingUp className="w-8 h-8 text-purple-500 mx-auto mb-2" />
            <p className="text-3xl font-bold text-gray-900">{assignments.length - completedAssignments}</p>
            <p className="text-sm text-gray-500 mt-1">Pending</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformancePage;
