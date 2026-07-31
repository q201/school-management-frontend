import teachers from '../data/teachers';

const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));
const STORAGE_KEY = 'school_teachers';

const getTeachersFromStorage = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : teachers;
};

const saveTeachersToStorage = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const teacherService = {
    async getAllTeachers() {
        await delay();
        return getTeachersFromStorage();
    },

    async getTeacherById(id) {
        await delay();
        const allTeachers = getTeachersFromStorage();
        const teacher = allTeachers.find(t => t.id === parseInt(id));
        if (!teacher) {
            throw new Error('Teacher not found');
        }
        return teacher;
    },

    async getTeachersByDepartment(department) {
        await delay();
        const allTeachers = getTeachersFromStorage();
        return allTeachers.filter(t => t.department === department);
    },

    async createTeacher(teacherData) {
        await delay();
        const allTeachers = getTeachersFromStorage();
        const newTeacher = {
            ...teacherData,
            id: Math.max(...allTeachers.map(t => t.id), 0) + 1,
            teacherId: `TCH${String(Math.max(...allTeachers.map(t => t.id), 0) + 1).padStart(3, '0')}`,
            joinDate: new Date().toISOString().split('T')[0],
            status: 'active',
            classesAssigned: []
        };
        const updated = [...allTeachers, newTeacher];
        saveTeachersToStorage(updated);
        return newTeacher;
    },

    async updateTeacher(id, teacherData) {
        await delay();
        const allTeachers = getTeachersFromStorage();
        const index = allTeachers.findIndex(t => t.id === parseInt(id));
        if (index === -1) {
            throw new Error('Teacher not found');
        }
        const updated = [...allTeachers];
        updated[index] = { ...updated[index], ...teacherData };
        saveTeachersToStorage(updated);
        return updated[index];
    },

    async deleteTeacher(id) {
        await delay();
        const allTeachers = getTeachersFromStorage();
        const filtered = allTeachers.filter(t => t.id !== parseInt(id));
        if (filtered.length === allTeachers.length) {
            throw new Error('Teacher not found');
        }
        saveTeachersToStorage(filtered);
        return { success: true, message: 'Teacher deleted successfully' };
    },

    async searchTeachers(query) {
        await delay();
        const allTeachers = getTeachersFromStorage();
        const lowerQuery = query.toLowerCase();
        return allTeachers.filter(t =>
            t.name.toLowerCase().includes(lowerQuery) ||
            t.email.toLowerCase().includes(lowerQuery) ||
            t.teacherId.toLowerCase().includes(lowerQuery) ||
            t.department.toLowerCase().includes(lowerQuery)
        );
    }
};

export default teacherService;
