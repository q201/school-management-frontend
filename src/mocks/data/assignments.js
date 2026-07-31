// Mock assignment data
export const assignments = [
    {
        id: 1,
        title: 'Algebra Problem Set 1',
        courseId: 1,
        courseName: 'Mathematics 10',
        teacherId: 1,
        description: 'Complete problems 1-20 from Chapter 3',
        dueDate: '2024-02-15',
        totalPoints: 100,
        assignedDate: '2024-02-01',
        status: 'active',
        submissions: [
            { studentId: 1, submittedDate: '2024-02-14', score: 95, status: 'graded' },
            { studentId: 2, submittedDate: '2024-02-13', score: 98, status: 'graded' },
            { studentId: 5, submittedDate: null, score: null, status: 'pending' }
        ]
    },
    {
        id: 2,
        title: 'Calculus Integration Assignment',
        courseId: 3,
        courseName: 'Calculus 12',
        teacherId: 1,
        description: 'Solve integration problems using various techniques',
        dueDate: '2024-02-20',
        totalPoints: 100,
        assignedDate: '2024-02-05',
        status: 'active',
        submissions: [
            { studentId: 4, submittedDate: '2024-02-18', score: 92, status: 'graded' }
        ]
    },
    {
        id: 3,
        title: 'Physics Lab Report - Mechanics',
        courseId: 4,
        courseName: 'Physics 11',
        teacherId: 2,
        description: 'Write a detailed lab report on the mechanics experiment',
        dueDate: '2024-02-25',
        totalPoints: 50,
        assignedDate: '2024-02-10',
        status: 'active',
        submissions: [
            { studentId: 3, submittedDate: null, score: null, status: 'pending' }
        ]
    },
    {
        id: 4,
        title: 'Chemistry Equations Worksheet',
        courseId: 5,
        courseName: 'Chemistry 10',
        teacherId: 2,
        description: 'Balance chemical equations and solve stoichiometry problems',
        dueDate: '2024-02-18',
        totalPoints: 75,
        assignedDate: '2024-02-08',
        status: 'active',
        submissions: [
            { studentId: 1, submittedDate: '2024-02-17', score: 70, status: 'graded' },
            { studentId: 6, submittedDate: '2024-02-16', score: 68, status: 'graded' }
        ]
    },
    {
        id: 5,
        title: 'Essay: Shakespeare Analysis',
        courseId: 6,
        courseName: 'English Literature 10',
        teacherId: 3,
        description: 'Write a 1000-word essay analyzing a Shakespeare play',
        dueDate: '2024-03-01',
        totalPoints: 100,
        assignedDate: '2024-02-12',
        status: 'active',
        submissions: [
            { studentId: 1, submittedDate: null, score: null, status: 'pending' },
            { studentId: 2, submittedDate: '2024-02-28', score: 96, status: 'graded' }
        ]
    },
    {
        id: 6,
        title: 'Python Programming Project',
        courseId: 9,
        courseName: 'Programming Fundamentals',
        teacherId: 5,
        description: 'Create a simple calculator program in Python',
        dueDate: '2024-02-22',
        totalPoints: 100,
        assignedDate: '2024-02-07',
        status: 'active',
        submissions: []
    }
];

export default assignments;
