import courses from '../data/courses';

const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));
const STORAGE_KEY = 'school_courses';

const getCoursesFromStorage = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : courses;
};

const saveCoursesToStorage = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const courseService = {
    async getAllCourses() {
        await delay();
        return getCoursesFromStorage();
    },

    async getCourseById(id) {
        await delay();
        const allCourses = getCoursesFromStorage();
        const course = allCourses.find(c => c.id === parseInt(id));
        if (!course) {
            throw new Error('Course not found');
        }
        return course;
    },

    async getCoursesByTeacher(teacherId) {
        await delay();
        const allCourses = getCoursesFromStorage();
        return allCourses.filter(c => c.teacherId === parseInt(teacherId));
    },

    async getCoursesByDepartment(department) {
        await delay();
        const allCourses = getCoursesFromStorage();
        return allCourses.filter(c => c.department === department);
    },

    async getCoursesByGrade(grade) {
        await delay();
        const allCourses = getCoursesFromStorage();
        return allCourses.filter(c => c.grade.includes(grade));
    },

    async createCourse(courseData) {
        await delay();
        const allCourses = getCoursesFromStorage();
        const newCourse = {
            ...courseData,
            id: Math.max(...allCourses.map(c => c.id), 0) + 1,
            enrolled: 0,
            status: 'active'
        };
        const updated = [...allCourses, newCourse];
        saveCoursesToStorage(updated);
        return newCourse;
    },

    async updateCourse(id, courseData) {
        await delay();
        const allCourses = getCoursesFromStorage();
        const index = allCourses.findIndex(c => c.id === parseInt(id));
        if (index === -1) {
            throw new Error('Course not found');
        }
        const updated = [...allCourses];
        updated[index] = { ...updated[index], ...courseData };
        saveCoursesToStorage(updated);
        return updated[index];
    },

    async deleteCourse(id) {
        await delay();
        const allCourses = getCoursesFromStorage();
        const filtered = allCourses.filter(c => c.id !== parseInt(id));
        if (filtered.length === allCourses.length) {
            throw new Error('Course not found');
        }
        saveCoursesToStorage(filtered);
        return { success: true, message: 'Course deleted successfully' };
    },

    async searchCourses(query) {
        await delay();
        const allCourses = getCoursesFromStorage();
        const lowerQuery = query.toLowerCase();
        return allCourses.filter(c =>
            c.name.toLowerCase().includes(lowerQuery) ||
            c.code.toLowerCase().includes(lowerQuery) ||
            c.department.toLowerCase().includes(lowerQuery)
        );
    }
};

export default courseService;
