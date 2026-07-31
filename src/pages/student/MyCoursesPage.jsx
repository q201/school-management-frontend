import React, { useState, useEffect } from 'react';
import { BookOpen, Clock, MapPin, Users, Search, TrendingUp, Award, Calendar, CheckCircle, Star } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import courseService from '../../mocks/services/courseService';
import { grades } from '../../mocks/data/grades';
import { assignments } from '../../mocks/data/assignments';
import { attendance as attendanceData } from '../../mocks/data/attendance';

const MyCoursesPage = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const allCourses = await courseService.getAllCourses();
      // Filter courses the student is enrolled in (based on grades data)
      const enrolledCourseIds = [...new Set(grades.filter(g => g.studentId === user.id).map(g => g.courseId))];
      const enrolledCourses = allCourses.filter(c => enrolledCourseIds.includes(c.id));
      setCourses(enrolledCourses);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCourseGrade = (courseId) => {
    const g = grades.find(g => g.courseId === courseId && g.studentId === user.id);
    return g || null;
  };

  const getCourseAssignments = (courseId) => {
    const courseAssignments = assignments.filter(a => a.courseId === courseId);
    const completed = courseAssignments.filter(a =>
      a.submissions?.some(s => s.studentId === user.id && (s.status === 'graded' || s.status === 'submitted'))
    ).length;
    return { total: courseAssignments.length, completed };
  };

  const getCourseAttendance = (courseId) => {
    const records = attendanceData.filter(a => a.courseId === courseId && a.studentId === user.id);
    const present = records.filter(a => a.status === 'present').length;
    return records.length > 0 ? Math.round((present / records.length) * 100) : 100;
  };

  const filtered = courses.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Overall stats
  const myGrades = grades.filter(g => g.studentId === user.id);
  const overallGPA = myGrades.length > 0
    ? (myGrades.reduce((sum, g) => {
        const points = g.score >= 93 ? 4.0 : g.score >= 90 ? 3.7 : g.score >= 87 ? 3.3 :
          g.score >= 83 ? 3.0 : g.score >= 80 ? 2.7 : g.score >= 77 ? 2.3 :
          g.score >= 73 ? 2.0 : g.score >= 70 ? 1.7 : 1.0;
        return sum + points * g.credits;
      }, 0) / myGrades.reduce((sum, g) => sum + g.credits, 0)).toFixed(2)
    : '0.00';
  const totalCredits = myGrades.reduce((sum, g) => sum + g.credits, 0);
  const avgScore = myGrades.length > 0 ? Math.round(myGrades.reduce((sum, g) => sum + g.score, 0) / myGrades.length) : 0;

  const getGradeColor = (grade) => {
    if (!grade) return 'text-gray-400';
    if (grade.startsWith('A')) return 'text-green-600';
    if (grade.startsWith('B')) return 'text-blue-600';
    if (grade.startsWith('C')) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getGradeBg = (grade) => {
    if (!grade) return 'bg-gray-100';
    if (grade.startsWith('A')) return 'bg-green-100';
    if (grade.startsWith('B')) return 'bg-blue-100';
    if (grade.startsWith('C')) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const getProgressColor = (pct) => {
    if (pct >= 90) return 'bg-green-500';
    if (pct >= 75) return 'bg-blue-500';
    if (pct >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h1 className="text-2xl font-bold text-gray-900">My Courses</h1>
        <p className="text-gray-600 mt-1">Your enrolled courses and academic progress</p>
      </div>

      {/* Academic Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-primary-100">GPA</p>
              <p className="text-3xl font-bold mt-1">{overallGPA}</p>
              <p className="text-xs text-primary-200 mt-1">out of 4.0</p>
            </div>
            <Star className="w-10 h-10 text-primary-200" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center"><BookOpen className="w-5 h-5 text-blue-600" /></div>
            <div><p className="text-sm text-gray-500">Enrolled</p><p className="text-xl font-bold text-gray-900">{courses.length} courses</p></div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center"><TrendingUp className="w-5 h-5 text-green-600" /></div>
            <div><p className="text-sm text-gray-500">Avg Score</p><p className="text-xl font-bold text-gray-900">{avgScore}%</p></div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center"><Award className="w-5 h-5 text-purple-600" /></div>
            <div><p className="text-sm text-gray-500">Credits</p><p className="text-xl font-bold text-gray-900">{totalCredits}</p></div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input type="text" placeholder="Search your courses..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
        </div>
      </div>

      {/* Course Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map(course => {
          const gradeData = getCourseGrade(course.id);
          const assignStats = getCourseAssignments(course.id);
          const attendRate = getCourseAttendance(course.id);

          return (
            <div key={course.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{course.name}</h3>
                      <p className="text-sm text-gray-500">{course.code} · {course.department}</p>
                    </div>
                  </div>
                  {gradeData && (
                    <div className={`${getGradeBg(gradeData.grade)} px-3 py-1.5 rounded-lg text-center`}>
                      <p className={`text-lg font-bold ${getGradeColor(gradeData.grade)}`}>{gradeData.grade}</p>
                      <p className="text-xs text-gray-500">{gradeData.score}%</p>
                    </div>
                  )}
                </div>

                <p className="text-sm text-gray-600 mt-3">{course.description}</p>

                <div className="grid grid-cols-3 gap-3 mt-4">
                  <div className="bg-gray-50 rounded-lg p-2.5 text-center">
                    <p className="text-sm font-bold text-gray-900">{course.credits}</p>
                    <p className="text-xs text-gray-500">Credits</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2.5 text-center">
                    <p className="text-sm font-bold text-gray-900">{assignStats.completed}/{assignStats.total}</p>
                    <p className="text-xs text-gray-500">Assignments</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2.5 text-center">
                    <p className={`text-sm font-bold ${attendRate >= 90 ? 'text-green-600' : attendRate >= 75 ? 'text-yellow-600' : 'text-red-600'}`}>{attendRate}%</p>
                    <p className="text-xs text-gray-500">Attendance</p>
                  </div>
                </div>

                {/* Progress Bar */}
                {assignStats.total > 0 && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-500">Assignment Progress</span>
                      <span className="text-xs font-medium text-gray-700">{Math.round((assignStats.completed / assignStats.total) * 100)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className={`h-2 rounded-full ${getProgressColor((assignStats.completed / assignStats.total) * 100)} transition-all duration-500`}
                        style={{ width: `${(assignStats.completed / assignStats.total) * 100}%` }}></div>
                    </div>
                  </div>
                )}

                <div className="flex items-center space-x-4 mt-4 pt-3 border-t border-gray-100 text-xs text-gray-500">
                  <span className="flex items-center"><Clock className="w-3.5 h-3.5 mr-1" />{course.schedule}</span>
                  <span className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1" />{course.room}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">No courses found</p>
          <p className="text-gray-400 text-sm mt-1">You don't have any enrolled courses yet</p>
        </div>
      )}
    </div>
  );
};

export default MyCoursesPage;
