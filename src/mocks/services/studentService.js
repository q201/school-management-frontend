import students from '../data/students';

// Simulate network delay
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

// Local storage key
const STORAGE_KEY = 'school_students';

// Get students from localStorage or use default
const getStudentsFromStorage = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : students;
};

// Save students to localStorage
const saveStudentsToStorage = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const studentService = {
    // Get all students
    async getAllStudents() {
        await delay();
        return getStudentsFromStorage();
    },

    // Get student by ID
    async getStudentById(id) {
        await delay();
        const allStudents = getStudentsFromStorage();
        const student = allStudents.find(s => s.id === parseInt(id));
        if (!student) {
            throw new Error('Student not found');
        }
        return student;
    },

    // Get students by grade
    async getStudentsByGrade(grade) {
        await delay();
        const allStudents = getStudentsFromStorage();
        return allStudents.filter(s => s.grade === grade);
    },

    // Get students by section
    async getStudentsBySection(section) {
        await delay();
        const allStudents = getStudentsFromStorage();
        return allStudents.filter(s => s.section === section);
    },

    // Create new student
    async createStudent(studentData) {
        await delay();
        const allStudents = getStudentsFromStorage();
        const newStudent = {
            ...studentData,
            id: Math.max(...allStudents.map(s => s.id), 0) + 1,
            studentId: `STU${String(Math.max(...allStudents.map(s => s.id), 0) + 1).padStart(3, '0')}`,
            enrollmentDate: new Date().toISOString().split('T')[0],
            status: 'active'
        };
        const updated = [...allStudents, newStudent];
        saveStudentsToStorage(updated);
        return newStudent;
    },

    // Update student
    async updateStudent(id, studentData) {
        await delay();
        const allStudents = getStudentsFromStorage();
        const index = allStudents.findIndex(s => s.id === parseInt(id));
        if (index === -1) {
            throw new Error('Student not found');
        }
        const updated = [...allStudents];
        updated[index] = { ...updated[index], ...studentData };
        saveStudentsToStorage(updated);
        return updated[index];
    },

    // Delete student
    async deleteStudent(id) {
        await delay();
        const allStudents = getStudentsFromStorage();
        const filtered = allStudents.filter(s => s.id !== parseInt(id));
        if (filtered.length === allStudents.length) {
            throw new Error('Student not found');
        }
        saveStudentsToStorage(filtered);
        return { success: true, message: 'Student deleted successfully' };
    },

    // Search students
    async searchStudents(query) {
        await delay();
        const allStudents = getStudentsFromStorage();
        const lowerQuery = query.toLowerCase();
        return allStudents.filter(s =>
            s.name.toLowerCase().includes(lowerQuery) ||
            s.email.toLowerCase().includes(lowerQuery) ||
            s.studentId.toLowerCase().includes(lowerQuery)
        );
    }
};

export default studentService;
