// Mock attendance data
export const attendance = [
    // Week 1 - Student 1
    { id: 1, studentId: 1, courseId: 1, date: '2024-02-05', status: 'present' },
    { id: 2, studentId: 1, courseId: 1, date: '2024-02-07', status: 'present' },
    { id: 3, studentId: 1, courseId: 1, date: '2024-02-09', status: 'present' },
    { id: 4, studentId: 1, courseId: 5, date: '2024-02-05', status: 'present' },
    { id: 5, studentId: 1, courseId: 5, date: '2024-02-07', status: 'absent' },

    // Week 1 - Student 2
    { id: 6, studentId: 2, courseId: 1, date: '2024-02-05', status: 'present' },
    { id: 7, studentId: 2, courseId: 1, date: '2024-02-07', status: 'present' },
    { id: 8, studentId: 2, courseId: 1, date: '2024-02-09', status: 'present' },
    { id: 9, studentId: 2, courseId: 5, date: '2024-02-05', status: 'present' },
    { id: 10, studentId: 2, courseId: 5, date: '2024-02-07', status: 'present' },

    // Week 1 - Student 3
    { id: 11, studentId: 3, courseId: 2, date: '2024-02-06', status: 'present' },
    { id: 12, studentId: 3, courseId: 2, date: '2024-02-08', status: 'present' },
    { id: 13, studentId: 3, courseId: 4, date: '2024-02-06', status: 'present' },
    { id: 14, studentId: 3, courseId: 4, date: '2024-02-08', status: 'late' },

    // Week 1 - Student 4
    { id: 15, studentId: 4, courseId: 3, date: '2024-02-05', status: 'present' },
    { id: 16, studentId: 4, courseId: 3, date: '2024-02-07', status: 'present' },
    { id: 17, studentId: 4, courseId: 3, date: '2024-02-09', status: 'present' },

    // Week 1 - Student 5
    { id: 18, studentId: 5, courseId: 1, date: '2024-02-05', status: 'present' },
    { id: 19, studentId: 5, courseId: 1, date: '2024-02-07', status: 'absent' },
    { id: 20, studentId: 5, courseId: 1, date: '2024-02-09', status: 'present' },
    { id: 21, studentId: 5, courseId: 9, date: '2024-02-05', status: 'present' },
    { id: 22, studentId: 5, courseId: 9, date: '2024-02-07', status: 'present' },

    // Week 1 - Student 6
    { id: 23, studentId: 6, courseId: 5, date: '2024-02-05', status: 'late' },
    { id: 24, studentId: 6, courseId: 5, date: '2024-02-07', status: 'present' },
    { id: 25, studentId: 6, courseId: 6, date: '2024-02-05', status: 'present' },
    { id: 26, studentId: 6, courseId: 6, date: '2024-02-07', status: 'absent' }
];

export default attendance;
