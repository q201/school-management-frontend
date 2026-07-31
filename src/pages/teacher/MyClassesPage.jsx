import React, { useState, useEffect } from 'react';
import { Users, BookOpen, Clock, MapPin, Search, Eye, X, UserCheck, TrendingUp, Award } from 'lucide-react';
import courseService from '../../mocks/services/courseService';
import studentService from '../../mocks/services/studentService';
import { grades } from '../../mocks/data/grades';
import { attendance as attendanceData } from '../../mocks/data/attendance';

const MyClassesPage = () => {
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedClass, setSelectedClass] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  useEffect(() => { loadData(); }, []);

  useEffect(() => {
    if (searchQuery) {
      setFilteredCourses(courses.filter(c =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.department.toLowerCase().includes(searchQuery.toLowerCase())
      ));
    } else {
      setFilteredCourses(courses);
    }
  }, [searchQuery, courses]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [courseData, studentData] = await Promise.all([
        courseService.getAllCourses(),
        studentService.getAllStudents()
      ]);
      setCourses(courseData);
      setStudents(studentData);
      setFilteredCourses(courseData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getClassStats = (courseId) => {
    const courseGrades = grades.filter(g => g.courseId === courseId);
    const avgScore = courseGrades.length > 0
      ? Math.round(courseGrades.reduce((sum, g) => sum + g.score, 0) / courseGrades.length)
      : 0;
    const courseAttendance = attendanceData.filter(a => a.courseId === courseId);
    const attendanceRate = courseAttendance.length > 0
      ? Math.round((courseAttendance.filter(a => a.status === 'present').length / courseAttendance.length) * 100)
      : 0;
    return { avgScore, attendanceRate, studentsCount: courseGrades.length };
  };

  const handleViewClass = (course) => {
    setSelectedClass(course);
    setShowDetailModal(true);
  };

  const getPerformanceColor = (score) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getPerformanceBg = (score) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 75) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  const totalStudents = courses.reduce((sum, c) => sum + c.enrolled, 0);
  const avgPerformance = courses.length > 0
    ? Math.round(courses.reduce((sum, c) => sum + getClassStats(c.id).avgScore, 0) / courses.length)
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Classes</h1>
          <p className="text-gray-600 mt-1">Manage your assigned classes and monitor student progress</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center"><BookOpen className="w-5 h-5 text-blue-600" /></div>
            <div><p className="text-sm text-gray-500">Total Classes</p><p className="text-xl font-bold text-gray-900">{courses.length}</p></div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center"><Users className="w-5 h-5 text-green-600" /></div>
            <div><p className="text-sm text-gray-500">Total Students</p><p className="text-xl font-bold text-gray-900">{totalStudents}</p></div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center"><TrendingUp className="w-5 h-5 text-purple-600" /></div>
            <div><p className="text-sm text-gray-500">Avg Performance</p><p className="text-xl font-bold text-gray-900">{avgPerformance}%</p></div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center"><Award className="w-5 h-5 text-orange-600" /></div>
            <div><p className="text-sm text-gray-500">Active Courses</p><p className="text-xl font-bold text-gray-900">{courses.filter(c => c.status === 'active').length}</p></div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input type="text" placeholder="Search classes by name, code, or department..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
        </div>
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => {
          const stats = getClassStats(course.id);
          return (
            <div key={course.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="bg-gradient-to-r from-primary-500 to-primary-700 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-primary-100 bg-white/20 px-2 py-1 rounded">{course.code}</span>
                  <span className={`text-xs font-medium px-2 py-1 rounded ${course.status === 'active' ? 'bg-green-400/20 text-green-100' : 'bg-gray-400/20 text-gray-200'}`}>
                    {course.status}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mt-3">{course.name}</h3>
                <p className="text-sm text-primary-100 mt-1">{course.department}</p>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center text-gray-500"><Users className="w-4 h-4 mr-1.5" />Students</span>
                  <span className="font-medium text-gray-900">{course.enrolled}/{course.capacity}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center text-gray-500"><Clock className="w-4 h-4 mr-1.5" />Schedule</span>
                  <span className="font-medium text-gray-900 text-xs">{course.schedule}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center text-gray-500"><MapPin className="w-4 h-4 mr-1.5" />Room</span>
                  <span className="font-medium text-gray-900">{course.room}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center text-gray-500"><TrendingUp className="w-4 h-4 mr-1.5" />Avg Score</span>
                  <span className={`font-bold ${getPerformanceColor(stats.avgScore)}`}>{stats.avgScore}%</span>
                </div>
                <div className="pt-3 border-t border-gray-100">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-500">Enrollment Capacity</span>
                    <span className="text-xs font-medium">{Math.round((course.enrolled / course.capacity) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div className={`h-1.5 rounded-full ${getPerformanceBg(100 - (course.enrolled / course.capacity) * 100)}`}
                      style={{ width: `${(course.enrolled / course.capacity) * 100}%` }}></div>
                  </div>
                </div>
                <button onClick={() => handleViewClass(course)}
                  className="w-full mt-2 flex items-center justify-center space-x-2 px-4 py-2 bg-primary-50 text-primary-700 rounded-lg hover:bg-primary-100 transition-colors text-sm font-medium">
                  <Eye className="w-4 h-4" /><span>View Details</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredCourses.length === 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No classes found</p>
        </div>
      )}

      {/* Detail Modal */}
      {showDetailModal && selectedClass && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-primary-500 to-primary-700 p-6 rounded-t-lg">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-medium text-primary-100 bg-white/20 px-2 py-1 rounded">{selectedClass.code}</span>
                  <h2 className="text-xl font-bold text-white mt-2">{selectedClass.name}</h2>
                  <p className="text-primary-100 text-sm mt-1">{selectedClass.department} · {selectedClass.credits} Credits</p>
                </div>
                <button onClick={() => setShowDetailModal(false)} className="text-white/70 hover:text-white"><X className="w-6 h-6" /></button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-gray-900">{selectedClass.enrolled}</p>
                  <p className="text-xs text-gray-500 mt-1">Enrolled</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-gray-900">{selectedClass.capacity}</p>
                  <p className="text-xs text-gray-500 mt-1">Capacity</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className={`text-2xl font-bold ${getPerformanceColor(getClassStats(selectedClass.id).avgScore)}`}>
                    {getClassStats(selectedClass.id).avgScore}%
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Avg Score</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-blue-600">{getClassStats(selectedClass.id).attendanceRate}%</p>
                  <p className="text-xs text-gray-500 mt-1">Attendance</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Description</p>
                <p className="text-gray-700">{selectedClass.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div><p className="text-sm text-gray-500">Schedule</p><p className="font-medium">{selectedClass.schedule}</p></div>
                <div><p className="text-sm text-gray-500">Room</p><p className="font-medium">{selectedClass.room}</p></div>
                <div><p className="text-sm text-gray-500">Grade Level</p><p className="font-medium">Grade {selectedClass.grade}</p></div>
                <div><p className="text-sm text-gray-500">Credits</p><p className="font-medium">{selectedClass.credits}</p></div>
              </div>

              {/* Student Grades for this class */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Student Performance</h3>
                <div className="space-y-2">
                  {grades.filter(g => g.courseId === selectedClass.id).map(g => {
                    const student = students.find(s => s.id === g.studentId);
                    return (
                      <div key={g.id} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                            <span className="text-primary-600 text-sm font-semibold">{student?.name?.charAt(0) || '?'}</span>
                          </div>
                          <div>
                            <p className="text-sm font-medium">{student?.name || `Student #${g.studentId}`}</p>
                            <p className="text-xs text-gray-500">Grade {g.grade}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-20 bg-gray-200 rounded-full h-1.5">
                            <div className={`h-1.5 rounded-full ${getPerformanceBg(100 - g.score)}`} style={{ width: `${g.score}%` }}></div>
                          </div>
                          <span className={`text-sm font-bold ${getPerformanceColor(g.score)}`}>{g.score}%</span>
                        </div>
                      </div>
                    );
                  })}
                  {grades.filter(g => g.courseId === selectedClass.id).length === 0 && (
                    <p className="text-sm text-gray-400 text-center py-4">No grades recorded yet</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyClassesPage;
