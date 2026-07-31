import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, TrendingDown, Users, BookOpen, Award, Target, ArrowUp, ArrowDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';
import courseService from '../../mocks/services/courseService';
import studentService from '../../mocks/services/studentService';
import { grades } from '../../mocks/data/grades';
import { assignments } from '../../mocks/data/assignments';
import { attendance as attendanceData } from '../../mocks/data/attendance';

const COLORS = ['#2563eb', '#16a34a', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

const AnalyticsPage = () => {
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [courseData, studentData] = await Promise.all([
        courseService.getAllCourses(),
        studentService.getAllStudents()
      ]);
      setCourses(courseData);
      setStudents(studentData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Performance by course
  const coursePerformance = courses.map(c => {
    const courseGrades = grades.filter(g => g.courseId === c.id);
    const avg = courseGrades.length ? Math.round(courseGrades.reduce((s, g) => s + g.score, 0) / courseGrades.length) : 0;
    return { name: c.name.length > 15 ? c.name.substring(0, 15) + '...' : c.name, average: avg, students: courseGrades.length, fullName: c.name };
  }).filter(c => c.students > 0);

  // Grade distribution
  const gradeDistribution = (() => {
    const dist = { 'A+': 0, 'A': 0, 'A-': 0, 'B+': 0, 'B': 0, 'B-': 0, 'C+': 0, 'C': 0 };
    grades.forEach(g => { if (dist[g.grade] !== undefined) dist[g.grade]++; });
    return Object.entries(dist).map(([name, value]) => ({ name, value }));
  })();

  // Attendance breakdown
  const attendanceBreakdown = (() => {
    const present = attendanceData.filter(a => a.status === 'present').length;
    const absent = attendanceData.filter(a => a.status === 'absent').length;
    const late = attendanceData.filter(a => a.status === 'late').length;
    return [
      { name: 'Present', value: present, color: '#16a34a' },
      { name: 'Absent', value: absent, color: '#ef4444' },
      { name: 'Late', value: late, color: '#f59e0b' }
    ];
  })();

  // Student performance ranking
  const studentRanking = students.map(s => {
    const studentGrades = grades.filter(g => g.studentId === s.id);
    const avg = studentGrades.length ? Math.round(studentGrades.reduce((sum, g) => sum + g.score, 0) / studentGrades.length) : 0;
    return { ...s, avgScore: avg, courseCount: studentGrades.length };
  }).sort((a, b) => b.avgScore - a.avgScore);

  // Assignment completion
  const assignmentStats = assignments.map(a => ({
    name: a.title.length > 20 ? a.title.substring(0, 20) + '...' : a.title,
    submitted: a.submissions?.filter(s => s.status === 'graded' || s.status === 'submitted').length || 0,
    pending: a.submissions?.filter(s => s.status === 'pending').length || 0,
    total: a.submissions?.length || 0
  }));

  // Summary stats
  const overallAvg = grades.length ? Math.round(grades.reduce((s, g) => s + g.score, 0) / grades.length) : 0;
  const totalPresent = attendanceData.filter(a => a.status === 'present').length;
  const attendanceRate = attendanceData.length ? Math.round((totalPresent / attendanceData.length) * 100) : 0;
  const assignmentCompletionRate = (() => {
    const total = assignments.reduce((sum, a) => sum + (a.submissions?.length || 0), 0);
    const completed = assignments.reduce((sum, a) => sum + (a.submissions?.filter(s => s.status === 'graded').length || 0), 0);
    return total ? Math.round((completed / total) * 100) : 0;
  })();

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-600 mt-1">Comprehensive overview of academic performance and trends</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Overall Average</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{overallAvg}%</p>
              <div className="flex items-center mt-2 text-xs"><ArrowUp className="w-3 h-3 text-green-500 mr-1" /><span className="text-green-600 font-medium">+3.2%</span><span className="text-gray-400 ml-1">vs last term</span></div>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center"><TrendingUp className="w-6 h-6 text-blue-600" /></div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Attendance Rate</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{attendanceRate}%</p>
              <div className="flex items-center mt-2 text-xs"><ArrowUp className="w-3 h-3 text-green-500 mr-1" /><span className="text-green-600 font-medium">+1.5%</span><span className="text-gray-400 ml-1">vs last term</span></div>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center"><Users className="w-6 h-6 text-green-600" /></div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Assignment Rate</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{assignmentCompletionRate}%</p>
              <div className="flex items-center mt-2 text-xs"><ArrowDown className="w-3 h-3 text-red-500 mr-1" /><span className="text-red-600 font-medium">-0.8%</span><span className="text-gray-400 ml-1">vs last term</span></div>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center"><Target className="w-6 h-6 text-purple-600" /></div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Courses</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{courses.length}</p>
              <div className="flex items-center mt-2 text-xs"><span className="text-gray-400">{courses.filter(c => c.status === 'active').length} active</span></div>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center"><BookOpen className="w-6 h-6 text-amber-600" /></div>
          </div>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance by Course */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Performance by Course</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={coursePerformance} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6b7280' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#6b7280' }} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                  formatter={(value, name) => [`${value}%`, 'Average Score']}
                  labelFormatter={(label) => coursePerformance.find(c => c.name === label)?.fullName || label} />
                <Bar dataKey="average" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Grade Distribution */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Grade Distribution</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gradeDistribution} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6b7280' }} />
                <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} allowDecimals={false} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
                  formatter={(value) => [`${value} students`, 'Count']} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {gradeDistribution.map((entry, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance Pie */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Attendance Breakdown</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={attendanceBreakdown} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">
                  {attendanceBreakdown.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Students */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 lg:col-span-2">
          <h3 className="font-semibold text-gray-900 mb-4">Student Rankings</h3>
          <div className="space-y-3">
            {studentRanking.map((student, idx) => (
              <div key={student.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    idx === 0 ? 'bg-yellow-100 text-yellow-700' :
                    idx === 1 ? 'bg-gray-200 text-gray-600' :
                    idx === 2 ? 'bg-amber-100 text-amber-700' :
                    'bg-gray-100 text-gray-500'
                  }`}>
                    {idx + 1}
                  </div>
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-600 font-semibold">{student.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{student.name}</p>
                    <p className="text-xs text-gray-500">{student.studentId} · Grade {student.grade}{student.section} · {student.courseCount} courses</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className={`h-2 rounded-full ${student.avgScore >= 90 ? 'bg-green-500' : student.avgScore >= 75 ? 'bg-yellow-500' : 'bg-red-500'}`}
                      style={{ width: `${student.avgScore}%` }}></div>
                  </div>
                  <span className={`text-sm font-bold min-w-[3rem] text-right ${student.avgScore >= 90 ? 'text-green-600' : student.avgScore >= 75 ? 'text-yellow-600' : 'text-red-600'}`}>
                    {student.avgScore}%
                  </span>
                  {idx < 3 && <Award className={`w-5 h-5 ${idx === 0 ? 'text-yellow-500' : idx === 1 ? 'text-gray-400' : 'text-amber-600'}`} />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
