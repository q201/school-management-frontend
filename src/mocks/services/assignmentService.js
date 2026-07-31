import assignments from '../data/assignments';

const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));
const STORAGE_KEY = 'school_assignments';

const getAssignmentsFromStorage = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : assignments;
};

const saveAssignmentsToStorage = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const assignmentService = {
    async getAllAssignments() {
        await delay();
        return getAssignmentsFromStorage();
    },

    async getAssignmentById(id) {
        await delay();
        const allAssignments = getAssignmentsFromStorage();
        const assignment = allAssignments.find(a => a.id === parseInt(id));
        if (!assignment) {
            throw new Error('Assignment not found');
        }
        return assignment;
    },

    async getAssignmentsByCourse(courseId) {
        await delay();
        const allAssignments = getAssignmentsFromStorage();
        return allAssignments.filter(a => a.courseId === parseInt(courseId));
    },

    async getAssignmentsByTeacher(teacherId) {
        await delay();
        const allAssignments = getAssignmentsFromStorage();
        return allAssignments.filter(a => a.teacherId === parseInt(teacherId));
    },

    async getAssignmentsByStudent(studentId) {
        await delay();
        const allAssignments = getAssignmentsFromStorage();
        // Return assignments where student is enrolled in the course
        // For now, return all assignments (in real app, would check enrollment)
        return allAssignments;
    },

    async createAssignment(assignmentData) {
        await delay();
        const allAssignments = getAssignmentsFromStorage();
        const newAssignment = {
            ...assignmentData,
            id: Math.max(...allAssignments.map(a => a.id), 0) + 1,
            assignedDate: new Date().toISOString().split('T')[0],
            status: 'active',
            submissions: []
        };
        const updated = [...allAssignments, newAssignment];
        saveAssignmentsToStorage(updated);
        return newAssignment;
    },

    async updateAssignment(id, assignmentData) {
        await delay();
        const allAssignments = getAssignmentsFromStorage();
        const index = allAssignments.findIndex(a => a.id === parseInt(id));
        if (index === -1) {
            throw new Error('Assignment not found');
        }
        const updated = [...allAssignments];
        updated[index] = { ...updated[index], ...assignmentData };
        saveAssignmentsToStorage(updated);
        return updated[index];
    },

    async deleteAssignment(id) {
        await delay();
        const allAssignments = getAssignmentsFromStorage();
        const filtered = allAssignments.filter(a => a.id !== parseInt(id));
        if (filtered.length === allAssignments.length) {
            throw new Error('Assignment not found');
        }
        saveAssignmentsToStorage(filtered);
        return { success: true, message: 'Assignment deleted successfully' };
    },

    async submitAssignment(assignmentId, studentId, submissionData) {
        await delay();
        const allAssignments = getAssignmentsFromStorage();
        const index = allAssignments.findIndex(a => a.id === parseInt(assignmentId));
        if (index === -1) {
            throw new Error('Assignment not found');
        }

        const updated = [...allAssignments];
        const submission = {
            studentId: parseInt(studentId),
            submittedDate: new Date().toISOString().split('T')[0],
            ...submissionData,
            status: 'submitted'
        };

        updated[index].submissions = updated[index].submissions || [];
        updated[index].submissions.push(submission);
        saveAssignmentsToStorage(updated);
        return submission;
    },

    async gradeSubmission(assignmentId, studentId, score) {
        await delay();
        const allAssignments = getAssignmentsFromStorage();
        const assignmentIndex = allAssignments.findIndex(a => a.id === parseInt(assignmentId));
        if (assignmentIndex === -1) {
            throw new Error('Assignment not found');
        }

        const updated = [...allAssignments];
        const submissionIndex = updated[assignmentIndex].submissions.findIndex(
            s => s.studentId === parseInt(studentId)
        );

        if (submissionIndex === -1) {
            throw new Error('Submission not found');
        }

        updated[assignmentIndex].submissions[submissionIndex].score = score;
        updated[assignmentIndex].submissions[submissionIndex].status = 'graded';
        saveAssignmentsToStorage(updated);
        return updated[assignmentIndex].submissions[submissionIndex];
    }
};

export default assignmentService;
