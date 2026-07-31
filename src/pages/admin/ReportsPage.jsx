import React, { useState, useEffect } from 'react';
import { BarChart3, Users, BookOpen, TrendingUp, TrendingDown, ArrowUp, ArrowDown, Download, Calendar, GraduationCap, UserCheck, Award, FileText } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend, AreaChart, Area } from 'recharts';
import studentService from '../../mocks/services/studentService';
import courseService from '../../mocks/services/courseService';
import { grades } from '../../mocks/data/grades';
import { assignments } from '../../mocks/data/assignments';
import { attendance as attendanceData } from '../../mocks/data/attendance';
import { teachers } from '../../mocks/data/teachers';

const COLORS = ['#2563eb', '#16a34a', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#f97316'];

const ReportsPage = () => {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [studentData, courseData] = await Promise.all([
        studentService.getAllStudents(),
        courseService.getAllCourses()
      ]);
      setStudents(studentData);
      setCourses(courseData);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Stats
  const totalStudents = students.length;
  const totalTeachers = teachers.length;
  const totalCourses = courses.length;
  const overallAvg = grades.length ? Math.round(grades.reduce((s, g) => s + g.score, 0) / grades.length) : 0;
  const totalAttendance = attendanceData.length;
  const presentCount = attendanceData.filter(a => a.status === 'present').length;
  const attendanceRate = totalAttendance ? Math.round((presentCount / totalAttendance) * 100) : 0;

  // Performance by department
  const deptPerformance = (() => {
    const depts = {};
    courses.forEach(c => {
      const courseGrades = grades.filter(g => g.courseId === c.id);
      if (!depts[c.department]) depts[c.department] = { scores: [], students: 0 };
      courseGrades.forEach(g => depts[c.department].scores.push(g.score));
      depts[c.department].students += courseGrades.length;
    });
    return Object.entries(depts).map(([name, data]) => ({
      name: name.length > 12 ? name.substring(0, 12) + '...' : name,
      average: data.scores.length ? Math.round(data.scores.reduce((s, v) => s + v, 0) / data.scores.length) : 0,
      students: data.students,
      fullName: name
    }));
  })();

  // Grade distribution
  const gradeDistribution = (() => {
    const dist = {};
    grades.forEach(g => { dist[g.grade] = (dist[g.grade] || 0) + 1; });
    return Object.entries(dist)
      .sort((a, b) => { const order = ['A+','A','A-','B+','B','B-','C+','C','C-','D','F']; return order.indexOf(a[0]) - order.indexOf(b[0]); })
      .map(([name, value]) => ({ name, value }));
  })();

  // Enrollment by grade level
  const enrollmentByGrade = (() => {
    const dist = {};
    students.forEach(s => { dist[`Grade ${s.grade}`] = (dist[`Grade ${s.grade}`] || 0) + 1; });
    return Object.entries(dist).sort().map(([name, value]) => ({ name, value }));
  })();

  // Attendance by course
  const attendanceByCourse = courses.map(c => {
    const records = attendanceData.filter(a => a.courseId === c.id);
    const present = records.filter(a => a.status === 'present').length;
    return {
      name: c.name.length > 15 ? c.name.substring(0, 15) + '...' : c.name,
      rate: records.length ? Math.round((present / records.length) * 100) : 0,
      total: records.length,
      fullName: c.name
    };
  }).filter(c => c.total > 0);

  // Student performance ranking
  const studentRanking = students.map(s => {
    const studentGrades = grades.filter(g => g.studentId === s.id);
    const avg = studentGrades.length ? Math.round(studentGrades.reduce((sum, g) => sum + g.score, 0) / studentGrades.length) : 0;
    return { ...s, avgScore: avg, courseCount: studentGrades.length };
  }).sort((a, b) => b.avgScore - a.avgScore);

  // Teacher performance
  const teacherStats = teachers.map(t => {
    const teacherCourses = courses.filter(c => c.teacherId === t.id);
    const courseIds = teacherCourses.map(c => c.id);
    const teacherGrades = grades.filter(g => courseIds.includes(g.courseId));
    const avg = teacherGrades.length ? Math.round(teacherGrades.reduce((s, g) => s + g.score, 0) / teacherGrades.length) : 0;
    return {
      name: t.name.length > 15 ? t.name.substring(0, 15) + '...' : t.name,
      avgStudentScore: avg,
      courses: teacherCourses.length,
      students: teacherGrades.length,
      fullName: t.name,
      department: t.department
    };
  });

  // Monthly trend (simulated)
  const monthlyTrend = [
    { month: 'Sep', attendance: 92, performance: 85 },
    { month: 'Oct', attendance: 90, performance: 87 },
    { month: 'Nov', attendance: 88, performance: 88 },
    { month: 'Dec', attendance: 85, performance: 86 },
    { month: 'Jan', attendance: 91, performance: 90 },
    { month: 'Feb', attendance: attendanceRate, performance: overallAvg },
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'students', label: 'Student Reports', icon: Users },
    { id: 'teachers', label: 'Teacher Reports', icon: GraduationCap },
    { id: 'courses', label: 'Course Reports', icon: BookOpen },
  ];

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
            <p className="text-gray-600 mt-1">Comprehensive school performance reports</p>
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
            <Download className="w-4 h-4" /><span>Export</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-1.5">
        <div className="flex space-x-1">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors flex-1 justify-center ${
                  activeTab === tab.id ? 'bg-primary-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}>
                <Icon className="w-4 h-4" /><span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <>
          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Students</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{totalStudents}</p>
                  <div className="flex items-center mt-1 text-xs"><ArrowUp className="w-3 h-3 text-green-500 mr-1" /><span className="text-green-600">+12%</span></div>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center"><Users className="w-6 h-6 text-blue-600" /></div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Average Score</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{overallAvg}%</p>
                  <div className="flex items-center mt-1 text-xs"><ArrowUp className="w-3 h-3 text-green-500 mr-1" /><span className="text-green-600">+3.2%</span></div>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center"><TrendingUp className="w-6 h-6 text-green-600" /></div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Attendance</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{attendanceRate}%</p>
                  <div className="flex items-center mt-1 text-xs"><ArrowDown className="w-3 h-3 text-red-500 mr-1" /><span className="text-red-600">-1.5%</span></div>
                </div>
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center"><UserCheck className="w-6 h-6 text-amber-600" /></div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Active Courses</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{totalCourses}</p>
                  <div className="flex items-center mt-1 text-xs text-gray-400">{totalTeachers} teachers</div>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center"><BookOpen className="w-6 h-6 text-purple-600" /></div>
              </div>
            </div>
          </div>

          {/* Trend Chart */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Performance & Attendance Trend</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyTrend} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <YAxis domain={[60, 100]} tick={{ fontSize: 11, fill: '#6b7280' }} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
                  <Legend />
                  <Area type="monotone" dataKey="performance" stroke="#2563eb" fill="#2563eb" fillOpacity={0.1} strokeWidth={2} name="Performance %" />
                  <Area type="monotone" dataKey="attendance" stroke="#16a34a" fill="#16a34a" fillOpacity={0.1} strokeWidth={2} name="Attendance %" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Department Performance + Grade Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Department Performance</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={deptPerformance} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6b7280' }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#6b7280' }} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
                      formatter={(value) => [`${value}%`, 'Average']}
                      labelFormatter={(label) => deptPerformance.find(d => d.name === label)?.fullName || label} />
                    <Bar dataKey="average" radius={[4, 4, 0, 0]}>
                      {deptPerformance.map((_, idx) => <Cell key={idx} fill={COLORS[idx % COLORS.length]} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Grade Distribution</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={gradeDistribution} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value"
                      label={({ name, value }) => `${name} (${value})`}>
                      {gradeDistribution.map((_, idx) => <Cell key={idx} fill={COLORS[idx % COLORS.length]} />)}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Enrollment */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Enrollment by Grade Level</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={enrollmentByGrade} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} allowDecimals={false} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
                  <Bar dataKey="value" fill="#8b5cf6" radius={[6, 6, 0, 0]} name="Students" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}

      {/* Student Reports Tab */}
      {activeTab === 'students' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900">Student Performance Report</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rank</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Grade/Section</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Courses</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Avg Score</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Attendance</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Performance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {studentRanking.map((s, idx) => (
                  <tr key={s.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                        idx === 0 ? 'bg-yellow-100 text-yellow-700' : idx === 1 ? 'bg-gray-200 text-gray-600' : idx === 2 ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-500'
                      }`}>{idx + 1}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                          <span className="text-primary-600 text-sm font-semibold">{s.name.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{s.name}</p>
                          <p className="text-xs text-gray-500">{s.studentId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{s.grade}-{s.section}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{s.courseCount}</td>
                    <td className="px-6 py-4">
                      <span className={`text-sm font-bold ${s.avgScore >= 90 ? 'text-green-600' : s.avgScore >= 80 ? 'text-blue-600' : 'text-yellow-600'}`}>
                        {s.avgScore}%
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{s.attendance}%</td>
                    <td className="px-6 py-4">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div className={`h-2 rounded-full ${s.avgScore >= 90 ? 'bg-green-500' : s.avgScore >= 80 ? 'bg-blue-500' : 'bg-yellow-500'}`}
                          style={{ width: `${s.avgScore}%` }}></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Teacher Reports Tab */}
      {activeTab === 'teachers' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {teacherStats.map((t, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start space-x-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{t.fullName}</h3>
                    <p className="text-sm text-gray-500">{t.department}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 mt-4">
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <p className="text-lg font-bold text-gray-900">{t.courses}</p>
                    <p className="text-xs text-gray-500">Courses</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <p className="text-lg font-bold text-gray-900">{t.students}</p>
                    <p className="text-xs text-gray-500">Students</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <p className={`text-lg font-bold ${t.avgStudentScore >= 90 ? 'text-green-600' : 'text-blue-600'}`}>{t.avgStudentScore}%</p>
                    <p className="text-xs text-gray-500">Avg Score</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Course Reports Tab */}
      {activeTab === 'courses' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Course Attendance Rates</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attendanceByCourse} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#6b7280' }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#6b7280' }} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
                    formatter={(v) => [`${v}%`, 'Attendance Rate']}
                    labelFormatter={(l) => attendanceByCourse.find(c => c.name === l)?.fullName || l} />
                  <Bar dataKey="rate" radius={[4, 4, 0, 0]}>
                    {attendanceByCourse.map((_, idx) => <Cell key={idx} fill={COLORS[idx % COLORS.length]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200"><h3 className="font-semibold text-gray-900">Course Details</h3></div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Course</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Enrolled</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Capacity</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fill Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {courses.map(c => (
                    <tr key={c.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <p className="text-sm font-medium text-gray-900">{c.name}</p>
                        <p className="text-xs text-gray-500">{c.code}</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{c.department}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{c.enrolled}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{c.capacity}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div className={`h-2 rounded-full ${(c.enrolled/c.capacity)*100 >= 90 ? 'bg-red-500' : (c.enrolled/c.capacity)*100 >= 70 ? 'bg-yellow-500' : 'bg-green-500'}`}
                              style={{ width: `${(c.enrolled/c.capacity)*100}%` }}></div>
                          </div>
                          <span className="text-xs text-gray-600">{Math.round((c.enrolled/c.capacity)*100)}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportsPage;
