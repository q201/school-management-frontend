import React, { useState, useEffect } from 'react';
import {
  FileText, Search, Plus, Edit2, Trash2, X, Clock, CheckCircle,
  AlertCircle, Calendar, BookOpen, Filter, Eye, Award
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import assignmentService from '../../mocks/services/assignmentService';
import courseService from '../../mocks/services/courseService';

const AssignmentsPage = () => {
  const { user } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [filteredAssignments, setFilteredAssignments] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [formData, setFormData] = useState({
    title: '', courseId: '', courseName: '', description: '',
    dueDate: '', totalPoints: 100
  });

  const isTeacher = user?.role === 'teacher';
  const isStudent = user?.role === 'student';

  useEffect(() => { loadData(); }, []);

  useEffect(() => {
    let filtered = assignments;
    if (searchQuery) {
      filtered = filtered.filter(a =>
        a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.courseName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (filterStatus !== 'all') {
      if (isStudent) {
        filtered = filtered.filter(a => {
          const sub = a.submissions?.find(s => s.studentId === user.id);
          if (filterStatus === 'submitted') return sub?.status === 'graded' || sub?.status === 'submitted';
          if (filterStatus === 'pending') return !sub || sub.status === 'pending';
          if (filterStatus === 'graded') return sub?.status === 'graded';
          return true;
        });
      } else {
        filtered = filtered.filter(a => a.status === filterStatus);
      }
    }
    setFilteredAssignments(filtered);
  }, [searchQuery, filterStatus, assignments]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [assignmentData, courseData] = await Promise.all([
        assignmentService.getAllAssignments(),
        courseService.getAllCourses()
      ]);
      setAssignments(assignmentData);
      setCourses(courseData);
      setFilteredAssignments(assignmentData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setFormData({ title: '', courseId: '', courseName: '', description: '', dueDate: '', totalPoints: 100 });
    setSelectedAssignment(null);
    setShowModal(true);
  };

  const handleEdit = (assignment) => {
    setSelectedAssignment(assignment);
    setFormData({ ...assignment });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this assignment?')) {
      try {
        await assignmentService.deleteAssignment(id);
        loadData();
      } catch (error) {
        console.error('Error deleting:', error);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const courseObj = courses.find(c => c.id === parseInt(formData.courseId));
      const dataToSave = { ...formData, courseName: courseObj?.name || formData.courseName, teacherId: user.id };
      if (selectedAssignment) {
        await assignmentService.updateAssignment(selectedAssignment.id, dataToSave);
      } else {
        await assignmentService.createAssignment(dataToSave);
      }
      setShowModal(false);
      loadData();
    } catch (error) {
      console.error('Error saving:', error);
    }
  };

  const handleViewDetail = (assignment) => {
    setSelectedAssignment(assignment);
    setShowDetailModal(true);
  };

  const getStatusBadge = (assignment) => {
    if (isStudent) {
      const sub = assignment.submissions?.find(s => s.studentId === user.id);
      if (!sub || sub.status === 'pending') {
        const isOverdue = new Date(assignment.dueDate) < new Date();
        return isOverdue
          ? <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800"><AlertCircle className="w-3 h-3 mr-1" />Overdue</span>
          : <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800"><Clock className="w-3 h-3 mr-1" />Pending</span>;
      }
      if (sub.status === 'submitted') return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"><CheckCircle className="w-3 h-3 mr-1" />Submitted</span>;
      if (sub.status === 'graded') return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"><Award className="w-3 h-3 mr-1" />{sub.score}/{assignment.totalPoints}</span>;
    }
    const totalSubs = assignment.submissions?.length || 0;
    const graded = assignment.submissions?.filter(s => s.status === 'graded').length || 0;
    return (
      <div className="flex items-center space-x-2">
        <span className="text-xs text-gray-500">{graded}/{totalSubs} graded</span>
        <div className="w-16 bg-gray-200 rounded-full h-1.5">
          <div className="bg-green-500 h-1.5 rounded-full" style={{ width: totalSubs ? `${(graded / totalSubs) * 100}%` : '0%' }}></div>
        </div>
      </div>
    );
  };

  const getStats = () => {
    const total = assignments.length;
    if (isStudent) {
      const submitted = assignments.filter(a => a.submissions?.find(s => s.studentId === user.id && (s.status === 'graded' || s.status === 'submitted'))).length;
      const pending = total - submitted;
      const avgScore = assignments.reduce((sum, a) => {
        const sub = a.submissions?.find(s => s.studentId === user.id && s.status === 'graded');
        return sub ? sum + (sub.score / a.totalPoints) * 100 : sum;
      }, 0);
      const gradedCount = assignments.filter(a => a.submissions?.find(s => s.studentId === user.id && s.status === 'graded')).length;
      return { total, submitted, pending, avgScore: gradedCount ? Math.round(avgScore / gradedCount) : 0 };
    }
    const totalSubs = assignments.reduce((sum, a) => sum + (a.submissions?.length || 0), 0);
    const gradedSubs = assignments.reduce((sum, a) => sum + (a.submissions?.filter(s => s.status === 'graded').length || 0), 0);
    return { total, totalSubs, gradedSubs, pendingGrading: totalSubs - gradedSubs };
  };

  const stats = getStats();

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Assignments</h1>
            <p className="text-gray-600 mt-1">{isTeacher ? 'Create and manage assignments for your courses' : 'View and submit your assignments'}</p>
          </div>
          {isTeacher && (
            <button onClick={handleCreate} className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
              <Plus className="w-5 h-5" /><span>New Assignment</span>
            </button>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center"><FileText className="w-5 h-5 text-blue-600" /></div>
            <div><p className="text-sm text-gray-500">Total</p><p className="text-xl font-bold text-gray-900">{stats.total}</p></div>
          </div>
        </div>
        {isStudent ? (
          <>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center"><CheckCircle className="w-5 h-5 text-green-600" /></div>
                <div><p className="text-sm text-gray-500">Submitted</p><p className="text-xl font-bold text-gray-900">{stats.submitted}</p></div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center"><Clock className="w-5 h-5 text-yellow-600" /></div>
                <div><p className="text-sm text-gray-500">Pending</p><p className="text-xl font-bold text-gray-900">{stats.pending}</p></div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center"><Award className="w-5 h-5 text-purple-600" /></div>
                <div><p className="text-sm text-gray-500">Avg Score</p><p className="text-xl font-bold text-gray-900">{stats.avgScore}%</p></div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center"><CheckCircle className="w-5 h-5 text-green-600" /></div>
                <div><p className="text-sm text-gray-500">Submissions</p><p className="text-xl font-bold text-gray-900">{stats.totalSubs}</p></div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center"><Award className="w-5 h-5 text-emerald-600" /></div>
                <div><p className="text-sm text-gray-500">Graded</p><p className="text-xl font-bold text-gray-900">{stats.gradedSubs}</p></div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center"><Clock className="w-5 h-5 text-orange-600" /></div>
                <div><p className="text-sm text-gray-500">Pending Grading</p><p className="text-xl font-bold text-gray-900">{stats.pendingGrading}</p></div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input type="text" placeholder="Search assignments..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm">
              <option value="all">All Status</option>
              {isStudent ? (
                <><option value="pending">Pending</option><option value="submitted">Submitted</option><option value="graded">Graded</option></>
              ) : (
                <><option value="active">Active</option><option value="closed">Closed</option></>
              )}
            </select>
          </div>
        </div>
      </div>

      {/* Assignments List */}
      <div className="space-y-4">
        {filteredAssignments.map((assignment) => (
          <div key={assignment.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4 flex-1">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-primary-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-gray-900">{assignment.title}</h3>
                  <div className="flex items-center space-x-4 mt-1">
                    <span className="flex items-center text-sm text-gray-500"><BookOpen className="w-4 h-4 mr-1" />{assignment.courseName}</span>
                    <span className="flex items-center text-sm text-gray-500"><Calendar className="w-4 h-4 mr-1" />Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                    <span className="text-sm text-gray-500">{assignment.totalPoints} pts</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2 line-clamp-2">{assignment.description}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 ml-4">
                {getStatusBadge(assignment)}
                <button onClick={() => handleViewDetail(assignment)} className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                  <Eye className="w-5 h-5" />
                </button>
                {isTeacher && (
                  <>
                    <button onClick={() => handleEdit(assignment)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(assignment.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}

        {filteredAssignments.length === 0 && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No assignments found</p>
            <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">{selectedAssignment ? 'Edit Assignment' : 'Create Assignment'}</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-6 h-6" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Course *</label>
                <select value={formData.courseId} onChange={(e) => setFormData({ ...formData, courseId: e.target.value })} required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
                  <option value="">Select Course</option>
                  {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Due Date *</label>
                  <input type="date" value={formData.dueDate} onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })} required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Total Points</label>
                  <input type="number" value={formData.totalPoints} onChange={(e) => setFormData({ ...formData, totalPoints: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
              </div>
              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">{selectedAssignment ? 'Save Changes' : 'Create Assignment'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showDetailModal && selectedAssignment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">{selectedAssignment.title}</h2>
              <button onClick={() => setShowDetailModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-6 h-6" /></button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div><p className="text-sm text-gray-500">Course</p><p className="font-medium">{selectedAssignment.courseName}</p></div>
                <div><p className="text-sm text-gray-500">Total Points</p><p className="font-medium">{selectedAssignment.totalPoints}</p></div>
                <div><p className="text-sm text-gray-500">Assigned Date</p><p className="font-medium">{new Date(selectedAssignment.assignedDate).toLocaleDateString()}</p></div>
                <div><p className="text-sm text-gray-500">Due Date</p><p className="font-medium">{new Date(selectedAssignment.dueDate).toLocaleDateString()}</p></div>
              </div>
              <div><p className="text-sm text-gray-500 mb-1">Description</p><p className="text-gray-700">{selectedAssignment.description}</p></div>

              {isTeacher && selectedAssignment.submissions?.length > 0 && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Submissions ({selectedAssignment.submissions.length})</h3>
                  <div className="space-y-2">
                    {selectedAssignment.submissions.map((sub, idx) => (
                      <div key={idx} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                            <span className="text-primary-600 text-sm font-semibold">S{sub.studentId}</span>
                          </div>
                          <div>
                            <p className="text-sm font-medium">Student #{sub.studentId}</p>
                            <p className="text-xs text-gray-500">{sub.submittedDate ? `Submitted: ${new Date(sub.submittedDate).toLocaleDateString()}` : 'Not submitted'}</p>
                          </div>
                        </div>
                        <div>
                          {sub.status === 'graded' ? (
                            <span className="text-sm font-semibold text-green-600">{sub.score}/{selectedAssignment.totalPoints}</span>
                          ) : (
                            <span className="text-xs text-yellow-600 bg-yellow-50 px-2 py-1 rounded">{sub.status}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssignmentsPage;
