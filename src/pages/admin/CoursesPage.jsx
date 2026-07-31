import React, { useState, useEffect } from 'react';
import { BookOpen, Search } from 'lucide-react';
import courseService from '../../mocks/services/courseService';

const CoursesPage = () => {
    const [courses, setCourses] = useState([]);
    const [filteredCourses, setFilteredCourses] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadCourses();
    }, []);

    useEffect(() => {
        if (searchQuery) {
            const filtered = courses.filter(course =>
                course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                course.department.toLowerCase().includes(searchQuery.toLowerCase())
            );
            setFilteredCourses(filtered);
        } else {
            setFilteredCourses(courses);
        }
    }, [searchQuery, courses]);

    const loadCourses = async () => {
        try {
            setLoading(true);
            const data = await courseService.getAllCourses();
            setCourses(data);
            setFilteredCourses(data);
        } catch (error) {
            console.error('Error loading courses:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div></div>;
    }

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border p-6">
                <h1 className="text-2xl font-bold">Courses Management</h1>
                <p className="text-gray-600 mt-1">Manage course catalog and enrollments</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm border p-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input type="text" placeholder="Search courses..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map((course) => (
                    <div key={course.id} className="bg-white rounded-lg shadow-sm border p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                                <BookOpen className="w-6 h-6 text-primary-600" />
                            </div>
                            <span className="text-sm font-medium text-gray-500">{course.code}</span>
                        </div>
                        <h3 className="font-semibold text-lg mb-2">{course.name}</h3>
                        <p className="text-sm text-gray-600 mb-4">{course.description}</p>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between"><span className="text-gray-600">Department:</span><span className="font-medium">{course.department}</span></div>
                            <div className="flex justify-between"><span className="text-gray-600">Credits:</span><span className="font-medium">{course.credits}</span></div>
                            <div className="flex justify-between"><span className="text-gray-600">Enrolled:</span><span className="font-medium">{course.enrolled}/{course.capacity}</span></div>
                            <div className="flex justify-between"><span className="text-gray-600">Schedule:</span><span className="font-medium text-xs">{course.schedule}</span></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CoursesPage;
