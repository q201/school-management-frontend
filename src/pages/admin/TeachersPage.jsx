import React, { useState, useEffect } from 'react';
import { GraduationCap, Search, Plus, Edit2, Trash2, X } from 'lucide-react';
import teacherService from '../../mocks/services/teacherService';

const TeachersPage = () => {
    const [teachers, setTeachers] = useState([]);
    const [filteredTeachers, setFilteredTeachers] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [modalMode, setModalMode] = useState('add');
    const [selectedTeacher, setSelectedTeacher] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        department: '',
        subjects: [],
        phone: '',
        dateOfBirth: '',
        qualification: '',
        experience: 0
    });

    useEffect(() => {
        loadTeachers();
    }, []);

    useEffect(() => {
        if (searchQuery) {
            const filtered = teachers.filter(teacher =>
                teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                teacher.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                teacher.teacherId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                teacher.department.toLowerCase().includes(searchQuery.toLowerCase())
            );
            setFilteredTeachers(filtered);
        } else {
            setFilteredTeachers(teachers);
        }
    }, [searchQuery, teachers]);

    const loadTeachers = async () => {
        try {
            setLoading(true);
            const data = await teacherService.getAllTeachers();
            setTeachers(data);
            setFilteredTeachers(data);
        } catch (error) {
            console.error('Error loading teachers:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddTeacher = () => {
        setModalMode('add');
        setFormData({
            name: '',
            email: '',
            department: '',
            subjects: [],
            phone: '',
            dateOfBirth: '',
            qualification: '',
            experience: 0
        });
        setShowModal(true);
    };

    const handleEditTeacher = (teacher) => {
        setModalMode('edit');
        setSelectedTeacher(teacher);
        setFormData(teacher);
        setShowModal(true);
    };

    const handleDeleteTeacher = async (id) => {
        if (window.confirm('Are you sure you want to delete this teacher?')) {
            try {
                await teacherService.deleteTeacher(id);
                loadTeachers();
            } catch (error) {
                console.error('Error deleting teacher:', error);
                alert('Failed to delete teacher');
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (modalMode === 'add') {
                await teacherService.createTeacher(formData);
            } else {
                await teacherService.updateTeacher(selectedTeacher.id, formData);
            }
            setShowModal(false);
            loadTeachers();
        } catch (error) {
            console.error('Error saving teacher:', error);
            alert('Failed to save teacher');
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        if (name === 'subjects') {
            setFormData({ ...formData, subjects: value.split(',').map(s => s.trim()) });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Teachers Management</h1>
                        <p className="text-gray-600 mt-1">Manage teacher records and assignments</p>
                    </div>
                    <button
                        onClick={handleAddTeacher}
                        className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                    >
                        <Plus className="w-5 h-5" />
                        <span>Add Teacher</span>
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search teachers..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Teacher</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Teacher ID</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subjects</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Experience</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredTeachers.map((teacher) => (
                                <tr key={teacher.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                                                <span className="text-primary-600 font-semibold">{teacher.name.charAt(0)}</span>
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">{teacher.name}</div>
                                                <div className="text-sm text-gray-500">{teacher.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-900">{teacher.teacherId}</td>
                                    <td className="px-6 py-4 text-sm text-gray-900">{teacher.department}</td>
                                    <td className="px-6 py-4 text-sm text-gray-900">{teacher.subjects.join(', ')}</td>
                                    <td className="px-6 py-4 text-sm text-gray-900">{teacher.experience} years</td>
                                    <td className="px-6 py-4 text-sm font-medium">
                                        <button onClick={() => handleEditTeacher(teacher)} className="text-primary-600 hover:text-primary-900 mr-3">
                                            <Edit2 className="w-4 h-4" />
                                        </button>
                                        <button onClick={() => handleDeleteTeacher(teacher.id)} className="text-red-600 hover:text-red-900">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b flex items-center justify-between">
                            <h2 className="text-xl font-bold">{modalMode === 'add' ? 'Add Teacher' : 'Edit Teacher'}</h2>
                            <button onClick={() => setShowModal(false)}><X className="w-6 h-6" /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Name *</label>
                                    <input type="text" name="name" value={formData.name} onChange={handleInputChange} required className="w-full px-3 py-2 border rounded-lg" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Email *</label>
                                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} required className="w-full px-3 py-2 border rounded-lg" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Department *</label>
                                    <input type="text" name="department" value={formData.department} onChange={handleInputChange} required className="w-full px-3 py-2 border rounded-lg" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Phone</label>
                                    <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-lg" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Qualification</label>
                                    <input type="text" name="qualification" value={formData.qualification} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-lg" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Experience (years)</label>
                                    <input type="number" name="experience" value={formData.experience} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-lg" />
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium mb-1">Subjects (comma-separated)</label>
                                    <input type="text" name="subjects" value={Array.isArray(formData.subjects) ? formData.subjects.join(', ') : ''} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-lg" />
                                </div>
                            </div>
                            <div className="flex justify-end space-x-3 pt-4 border-t">
                                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border rounded-lg">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-primary-600 text-white rounded-lg">{modalMode === 'add' ? 'Add' : 'Save'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TeachersPage;
