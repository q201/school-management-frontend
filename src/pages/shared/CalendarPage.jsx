import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Plus } from 'lucide-react';
import calendarService from '../../mocks/services/calendarService';

const CalendarPage = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

    useEffect(() => {
        loadEvents();
    }, []);

    const loadEvents = async () => {
        try {
            setLoading(true);
            const data = await calendarService.getAllEvents();
            setEvents(data);
        } catch (error) {
            console.error('Error loading events:', error);
        } finally {
            setLoading(false);
        }
    };

    const getEventsByDate = (date) => {
        return events.filter(e => e.date === date);
    };

    const getEventColor = (type) => {
        const colors = {
            exam: 'bg-red-100 text-red-800 border-red-200',
            meeting: 'bg-blue-100 text-blue-800 border-blue-200',
            lab: 'bg-green-100 text-green-800 border-green-200',
            event: 'bg-purple-100 text-purple-800 border-purple-200',
            quiz: 'bg-yellow-100 text-yellow-800 border-yellow-200',
            workshop: 'bg-indigo-100 text-indigo-800 border-indigo-200',
            deadline: 'bg-orange-100 text-orange-800 border-orange-200'
        };
        return colors[type] || 'bg-gray-100 text-gray-800 border-gray-200';
    };

    if (loading) {
        return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div></div>;
    }

    const todayEvents = getEventsByDate(selectedDate);
    const upcomingEvents = events.filter(e => e.date > selectedDate).slice(0, 5);

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Calendar</h1>
                        <p className="text-gray-600 mt-1">View and manage school events</p>
                    </div>
                    <button className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
                        <Plus className="w-5 h-5" />
                        <span>Add Event</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border p-6">
                    <h2 className="text-lg font-semibold mb-4">Today's Events</h2>
                    {todayEvents.length > 0 ? (
                        <div className="space-y-3">
                            {todayEvents.map(event => (
                                <div key={event.id} className={`p-4 rounded-lg border ${getEventColor(event.type)}`}>
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h3 className="font-semibold">{event.title}</h3>
                                            <p className="text-sm mt-1">{event.description}</p>
                                            <div className="flex items-center space-x-4 mt-2 text-sm">
                                                <span>⏰ {event.startTime} - {event.endTime}</span>
                                                <span>📍 {event.location}</span>
                                            </div>
                                        </div>
                                        <span className="text-xs font-medium px-2 py-1 rounded">{event.type}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8 text-gray-500">
                            <CalendarIcon className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                            <p>No events today</p>
                        </div>
                    )}
                </div>

                <div className="bg-white rounded-lg shadow-sm border p-6">
                    <h2 className="text-lg font-semibold mb-4">Upcoming Events</h2>
                    <div className="space-y-3">
                        {upcomingEvents.map(event => (
                            <div key={event.id} className="p-3 border rounded-lg hover:bg-gray-50">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <h4 className="font-medium text-sm">{event.title}</h4>
                                        <p className="text-xs text-gray-600 mt-1">{event.date}</p>
                                        <p className="text-xs text-gray-500">{event.location}</p>
                                    </div>
                                    <span className={`text-xs px-2 py-1 rounded ${getEventColor(event.type)}`}>{event.type}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border p-6">
                <h2 className="text-lg font-semibold mb-4">All Events</h2>
                <div className="space-y-2">
                    {events.map(event => (
                        <div key={event.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                            <div className="flex items-center space-x-4">
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-primary-600">{new Date(event.date).getDate()}</div>
                                    <div className="text-xs text-gray-500">{new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}</div>
                                </div>
                                <div>
                                    <h4 className="font-medium">{event.title}</h4>
                                    <p className="text-sm text-gray-600">{event.courseName || 'School Event'}</p>
                                    <p className="text-xs text-gray-500">{event.startTime} - {event.endTime} • {event.location}</p>
                                </div>
                            </div>
                            <span className={`text-xs px-3 py-1 rounded-full ${getEventColor(event.type)}`}>{event.type}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CalendarPage;
