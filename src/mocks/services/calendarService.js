import calendarEvents from '../data/calendar';

const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));
const STORAGE_KEY = 'school_calendar';

const getEventsFromStorage = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : calendarEvents;
};

const saveEventsToStorage = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const calendarService = {
    async getAllEvents() {
        await delay();
        return getEventsFromStorage();
    },

    async getEventById(id) {
        await delay();
        const allEvents = getEventsFromStorage();
        const event = allEvents.find(e => e.id === parseInt(id));
        if (!event) {
            throw new Error('Event not found');
        }
        return event;
    },

    async getEventsByDate(date) {
        await delay();
        const allEvents = getEventsFromStorage();
        return allEvents.filter(e => e.date === date);
    },

    async getEventsByDateRange(startDate, endDate) {
        await delay();
        const allEvents = getEventsFromStorage();
        return allEvents.filter(e => e.date >= startDate && e.date <= endDate);
    },

    async getEventsByType(type) {
        await delay();
        const allEvents = getEventsFromStorage();
        return allEvents.filter(e => e.type === type);
    },

    async getEventsByCourse(courseId) {
        await delay();
        const allEvents = getEventsFromStorage();
        return allEvents.filter(e => e.courseId === parseInt(courseId));
    },

    async createEvent(eventData) {
        await delay();
        const allEvents = getEventsFromStorage();
        const newEvent = {
            ...eventData,
            id: Math.max(...allEvents.map(e => e.id), 0) + 1
        };
        const updated = [...allEvents, newEvent];
        saveEventsToStorage(updated);
        return newEvent;
    },

    async updateEvent(id, eventData) {
        await delay();
        const allEvents = getEventsFromStorage();
        const index = allEvents.findIndex(e => e.id === parseInt(id));
        if (index === -1) {
            throw new Error('Event not found');
        }
        const updated = [...allEvents];
        updated[index] = { ...updated[index], ...eventData };
        saveEventsToStorage(updated);
        return updated[index];
    },

    async deleteEvent(id) {
        await delay();
        const allEvents = getEventsFromStorage();
        const filtered = allEvents.filter(e => e.id !== parseInt(id));
        if (filtered.length === allEvents.length) {
            throw new Error('Event not found');
        }
        saveEventsToStorage(filtered);
        return { success: true, message: 'Event deleted successfully' };
    }
};

export default calendarService;
