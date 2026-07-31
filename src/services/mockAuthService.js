// Mock authentication service for testing without backend
// This simulates API responses for login, registration, and token verification

const MOCK_USERS = {
    student: {
        email: 'student@school.com',
        password: 'password',
        user: {
            id: 1,
            name: 'John Student',
            email: 'student@school.com',
            role: 'student',
            studentId: 'STU001',
            grade: '10A'
        }
    },
    teacher: {
        email: 'teacher@school.com',
        password: 'password',
        user: {
            id: 2,
            name: 'Sarah Teacher',
            email: 'teacher@school.com',
            role: 'teacher',
            teacherId: 'TCH001',
            department: 'Mathematics'
        }
    },
    admin: {
        email: 'admin@school.com',
        password: 'password',
        user: {
            id: 3,
            name: 'Admin User',
            email: 'admin@school.com',
            role: 'admin',
            adminId: 'ADM001'
        }
    }
};

// Simulate network delay
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Generate a mock JWT token
const generateMockToken = (user) => {
    return `mock_token_${user.role}_${Date.now()}`;
};

export const mockAuthService = {
    async login(credentials) {
        await delay(500); // Simulate network delay

        const { email, password, role } = credentials;

        // Find matching user
        const mockUser = MOCK_USERS[role];

        if (!mockUser || mockUser.email !== email || mockUser.password !== password) {
            throw new Error('Invalid credentials. Use the demo credentials shown on the login page.');
        }

        const token = generateMockToken(mockUser.user);

        return {
            token,
            user: mockUser.user
        };
    },

    async register(userData) {
        await delay(500);
        throw new Error('Registration is not available in mock mode');
    },

    async verifyToken(token) {
        await delay(200);

        if (!token || !token.startsWith('mock_token_')) {
            throw new Error('Invalid token');
        }

        // Extract role from token
        const parts = token.split('_');
        const role = parts[2];

        const mockUser = MOCK_USERS[role];
        if (!mockUser) {
            throw new Error('Invalid token');
        }

        return mockUser.user;
    },

    async logout() {
        await delay(200);
        return { success: true };
    },

    async changePassword(passwordData) {
        await delay(500);
        throw new Error('Password change is not available in mock mode');
    }
};
