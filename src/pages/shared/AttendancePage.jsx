import React, { useState, useEffect } from 'react';
import { UserCheck, UserX, Clock, Search, Filter, Calendar, Users, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import studentService from '../../mocks/services/studentService';
import courseService from '../../mocks/services/courseService';
import { attendance as attendanceData } from '../../mocks/data/attendance';

const AttendancePage = () => {
  const { user } = useAuth();
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(true);
  const [markingMode, setMarkingMode] = useState(false);
  const [attendanceMarks, setAttendanceMarks] = useState({});

  const isTeacher = user?.role === 'teacher';
  const isStudent = user?.role === 'student';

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
      // Load attendance from localStorage or fall back to mock
      const stored = localStorage.getItem('school_attendance');
      setAttendance(stored ? JSON.parse(stored) : attendanceData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveAttendance = (data) => {
    localStorage.setItem('school_attendance', JSON.stringify(data));
    setAttendance(data);
  };

  const handleStartMarking = () => {
    setMarkingMode(true);
    const marks = {};
    students.forEach(s => { marks[s.id] = 'present'; });
    setAttendanceMarks(marks);
  };

  const handleMarkAttendance = (studentId, status) => {
    setAttendanceMarks(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSaveAttendance = () => {
    const newRecords = Object.entries(attendanceMarks).map(([studentId, status], idx) => ({
      id: attendance.length + idx + 1,
      studentId: parseInt(studentId),
      courseId: selectedCourse === 'all' ? 1 : parseInt(selectedCourse),
      date: selectedDate,
      status
    }));
    saveAttendance([...attendance, ...newRecords]);
    setMarkingMode(false);
    setAttendanceMarks({});
  };

  const handleMarkAll = (status) => {
    const marks = {};
    students.forEach(s => { marks[s.id] = status; });
    setAttendanceMarks(marks);
  };

  // Calculate stats
  const getStats = () => {
    const relevantRecords = isStudent
      ? attendance.filter(a => a.studentId === user.id)
      : attendance;
    const total = relevantRecords.length;
    const present = relevantRecords.filter(a => a.status === 'present').length;
    const absent = relevantRecords.filter(a => a.status === 'absent').length;
    const late = relevantRecords.filter(a => a.status === 'late').length;
    const percentage = total > 0 ? Math.round((present / total) * 100) : 0;
    return { total, present, absent, late, percentage };
  };

  const stats = getStats();

  // Get student attendance for student view
  const getStudentAttendanceByDate = () => {
    if (!isStudent) return [];
    return attendance
      .filter(a => a.studentId === user.id)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  // Get attendance for a specific date (teacher view)
  const getAttendanceForDate = () => {
    return attendance.filter(a => a.date === selectedDate &&
      (selectedCourse === 'all' || a.courseId === parseInt(selectedCourse)));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'present': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'absent': return <XCircle className="w-5 h-5 text-red-500" />;
      case 'late': return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      default: return null;
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      present: 'bg-green-100 text-green-800',
      absent: 'bg-red-100 text-red-800',
      late: 'bg-yellow-100 text-yellow-800'
    };
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${styles[status] || 'bg-gray-100 text-gray-800'}`}>
        {status}
      </span>
    );
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Attendance</h1>
            <p className="text-gray-600 mt-1">{isTeacher ? 'Mark and manage student attendance' : 'View your attendance records'}</p>
          </div>
          {isTeacher && !markingMode && (
            <button onClick={handleStartMarking} className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
              <UserCheck className="w-5 h-5" /><span>Mark Attendance</span>
            </button>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center"><Calendar className="w-5 h-5 text-blue-600" /></div>
            <div><p className="text-sm text-gray-500">Total Days</p><p className="text-xl font-bold text-gray-900">{stats.total}</p></div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center"><CheckCircle className="w-5 h-5 text-green-600" /></div>
            <div><p className="text-sm text-gray-500">Present</p><p className="text-xl font-bold text-green-600">{stats.present}</p></div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center"><XCircle className="w-5 h-5 text-red-600" /></div>
            <div><p className="text-sm text-gray-500">Absent</p><p className="text-xl font-bold text-red-600">{stats.absent}</p></div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center"><AlertTriangle className="w-5 h-5 text-yellow-600" /></div>
            <div><p className="text-sm text-gray-500">Late</p><p className="text-xl font-bold text-yellow-600">{stats.late}</p></div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center"><UserCheck className="w-5 h-5 text-primary-600" /></div>
            <div><p className="text-sm text-gray-500">Rate</p><p className="text-xl font-bold text-primary-600">{stats.percentage}%</p></div>
          </div>
        </div>
      </div>

      {/* Filters */}
      {isTeacher && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-gray-500" />
              <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <select value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm">
                <option value="all">All Courses</option>
                {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Marking Mode */}
      {markingMode && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="bg-primary-50 border-b border-primary-100 p-4 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-primary-900">Mark Attendance — {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</h3>
              <p className="text-sm text-primary-700 mt-1">Click buttons to mark status for each student</p>
            </div>
            <div className="flex items-center space-x-2">
              <button onClick={() => handleMarkAll('present')} className="px-3 py-1.5 text-xs font-medium bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">All Present</button>
              <button onClick={() => handleMarkAll('absent')} className="px-3 py-1.5 text-xs font-medium bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">All Absent</button>
            </div>
          </div>
          <div className="divide-y divide-gray-100">
            {students.map((student) => (
              <div key={student.id} className="flex items-center justify-between p-4 hover:bg-gray-50">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-600 font-semibold">{student.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{student.name}</p>
                    <p className="text-sm text-gray-500">{student.studentId} · Grade {student.grade}-{student.section}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {['present', 'late', 'absent'].map(status => (
                    <button key={status} onClick={() => handleMarkAttendance(student.id, status)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors capitalize ${
                        attendanceMarks[student.id] === status
                          ? status === 'present' ? 'bg-green-600 text-white' : status === 'late' ? 'bg-yellow-500 text-white' : 'bg-red-600 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}>
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="bg-gray-50 border-t border-gray-200 p-4 flex justify-end space-x-3">
            <button onClick={() => { setMarkingMode(false); setAttendanceMarks({}); }}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100">Cancel</button>
            <button onClick={handleSaveAttendance}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">Save Attendance</button>
          </div>
        </div>
      )}

      {/* Attendance Records */}
      {!markingMode && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900">
              {isStudent ? 'My Attendance Records' : `Attendance Records — ${new Date(selectedDate).toLocaleDateString()}`}
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {isStudent ? (
                    <>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    </>
                  ) : (
                    <>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {isStudent ? (
                  getStudentAttendanceByDate().map((record) => {
                    const course = courses.find(c => c.id === record.courseId);
                    return (
                      <tr key={record.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{new Date(record.date).toLocaleDateString()}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{course?.name || `Course #${record.courseId}`}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{getStatusBadge(record.status)}</td>
                      </tr>
                    );
                  })
                ) : (
                  getAttendanceForDate().map((record) => {
                    const student = students.find(s => s.id === record.studentId);
                    const course = courses.find(c => c.id === record.courseId);
                    return (
                      <tr key={record.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                              <span className="text-primary-600 text-sm font-semibold">{student?.name?.charAt(0) || '?'}</span>
                            </div>
                            <span className="text-sm font-medium text-gray-900">{student?.name || `Student #${record.studentId}`}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student?.studentId || '-'}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{course?.name || `Course #${record.courseId}`}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{getStatusBadge(record.status)}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
          {((isStudent && getStudentAttendanceByDate().length === 0) || (!isStudent && getAttendanceForDate().length === 0)) && (
            <div className="text-center py-12">
              <UserCheck className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No attendance records found</p>
              <p className="text-gray-400 text-sm mt-1">{isTeacher ? 'Try selecting a different date or course' : 'Your attendance records will appear here'}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AttendancePage;
