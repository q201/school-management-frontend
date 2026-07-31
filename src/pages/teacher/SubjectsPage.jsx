import React, { useState, useEffect } from 'react';
import { BookOpen, Search, Users, Clock, TrendingUp, Award, FileText, BarChart3, MapPin } from 'lucide-react';
import courseService from '../../mocks/services/courseService';
import { assignments } from '../../mocks/data/assignments';
import { grades } from '../../mocks/data/grades';

const SubjectsPage = () => {
  const [courses, setCourses] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await courseService.getAllCourses();
      setCourses(data);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const departments = [...new Set(courses.map(c => c.department))];

  const filtered = courses.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = selectedDept === 'all' || c.department === selectedDept;
    return matchesSearch && matchesDept;
  });

  const getSubjectStats = (courseId) => {
    const courseAssignments = assignments.filter(a => a.courseId === courseId);
    const courseGrades = grades.filter(g => g.courseId === courseId);
    const avgScore = courseGrades.length > 0
      ? Math.round(courseGrades.reduce((sum, g) => sum + g.score, 0) / courseGrades.length)
      : 0;
    const topScore = courseGrades.length > 0 ? Math.max(...courseGrades.map(g => g.score)) : 0;
    const lowScore = courseGrades.length > 0 ? Math.min(...courseGrades.map(g => g.score)) : 0;
    return { assignmentCount: courseAssignments.length, avgScore, topScore, lowScore, studentCount: courseGrades.length };
  };

  const getDeptColor = (dept) => {
    const colors = {
      'Mathematics': { bg: 'bg-blue-500', light: 'bg-blue-100', text: 'text-blue-600' },
      'Science': { bg: 'bg-green-500', light: 'bg-green-100', text: 'text-green-600' },
      'English': { bg: 'bg-purple-500', light: 'bg-purple-100', text: 'text-purple-600' },
      'History': { bg: 'bg-amber-500', light: 'bg-amber-100', text: 'text-amber-600' },
      'Computer Science': { bg: 'bg-cyan-500', light: 'bg-cyan-100', text: 'text-cyan-600' }
    };
    return colors[dept] || { bg: 'bg-gray-500', light: 'bg-gray-100', text: 'text-gray-600' };
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h1 className="text-2xl font-bold text-gray-900">Subjects</h1>
        <p className="text-gray-600 mt-1">Overview of all subjects and their performance metrics</p>
      </div>

      {/* Department Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {departments.map(dept => {
          const deptCourses = courses.filter(c => c.department === dept);
          const color = getDeptColor(dept);
          return (
            <button key={dept} onClick={() => setSelectedDept(selectedDept === dept ? 'all' : dept)}
              className={`bg-white rounded-lg shadow-sm border p-4 text-left transition-all hover:shadow-md ${selectedDept === dept ? 'ring-2 ring-primary-500 border-primary-300' : 'border-gray-200'}`}>
              <div className={`w-10 h-10 ${color.light} rounded-lg flex items-center justify-center mb-3`}>
                <BookOpen className={`w-5 h-5 ${color.text}`} />
              </div>
              <p className="text-sm font-semibold text-gray-900">{dept}</p>
              <p className="text-xs text-gray-500 mt-1">{deptCourses.length} course{deptCourses.length !== 1 ? 's' : ''}</p>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input type="text" placeholder="Search subjects..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
          {selectedDept !== 'all' && (
            <button onClick={() => setSelectedDept('all')}
              className="px-3 py-2 text-sm text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors">
              Clear Filter: {selectedDept}
            </button>
          )}
        </div>
      </div>

      {/* Subjects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map(course => {
          const stats = getSubjectStats(course.id);
          const color = getDeptColor(course.department);
          return (
            <div key={course.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="flex">
                <div className={`w-2 ${color.bg}`}></div>
                <div className="flex-1 p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="text-lg font-semibold text-gray-900">{course.name}</h3>
                        <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded">{course.code}</span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">{course.department} · Grade {course.grade} · {course.credits} Credits</p>
                    </div>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${course.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                      {course.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-3">{course.description}</p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                    <div className="bg-gray-50 rounded-lg p-2 text-center">
                      <div className="flex items-center justify-center space-x-1"><Users className="w-3.5 h-3.5 text-gray-400" /><span className="text-sm font-bold text-gray-900">{course.enrolled}</span></div>
                      <p className="text-xs text-gray-500 mt-0.5">Students</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-2 text-center">
                      <div className="flex items-center justify-center space-x-1"><FileText className="w-3.5 h-3.5 text-gray-400" /><span className="text-sm font-bold text-gray-900">{stats.assignmentCount}</span></div>
                      <p className="text-xs text-gray-500 mt-0.5">Assignments</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-2 text-center">
                      <div className="flex items-center justify-center space-x-1"><TrendingUp className="w-3.5 h-3.5 text-gray-400" /><span className={`text-sm font-bold ${stats.avgScore >= 90 ? 'text-green-600' : stats.avgScore >= 75 ? 'text-yellow-600' : 'text-red-600'}`}>{stats.avgScore}%</span></div>
                      <p className="text-xs text-gray-500 mt-0.5">Avg Score</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-2 text-center">
                      <div className="flex items-center justify-center space-x-1"><Award className="w-3.5 h-3.5 text-gray-400" /><span className="text-sm font-bold text-green-600">{stats.topScore}%</span></div>
                      <p className="text-xs text-gray-500 mt-0.5">Top Score</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 mt-4 text-xs text-gray-500">
                    <span className="flex items-center"><Clock className="w-3.5 h-3.5 mr-1" />{course.schedule}</span>
                    <span className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1" />{course.room}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No subjects found</p>
        </div>
      )}
    </div>
  );
};

export default SubjectsPage;
