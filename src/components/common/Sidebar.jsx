import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Home, 
  Users, 
  BookOpen, 
  BarChart3, 
  Calendar, 
  Settings,
  GraduationCap,
  UserCheck,
  FileText,
  Award
} from 'lucide-react';

const Sidebar = () => {
  const { user } = useAuth();

  const getMenuItems = () => {
    const commonItems = [
      { icon: Home, label: 'Dashboard', path: '/dashboard' },
      { icon: Calendar, label: 'Calendar', path: '/calendar' },
    ];

    switch (user?.role) {
      case 'student':
        return [
          ...commonItems,
          { icon: BookOpen, label: 'My Courses', path: '/courses' },
          { icon: BarChart3, label: 'Performance', path: '/performance' },
          { icon: Award, label: 'Achievements', path: '/achievements' },
          { icon: FileText, label: 'Assignments', path: '/assignments' },
        ];
      
      case 'teacher':
        return [
          ...commonItems,
          { icon: Users, label: 'My Classes', path: '/classes' },
          { icon: BookOpen, label: 'Subjects', path: '/subjects' },
          { icon: BarChart3, label: 'Analytics', path: '/analytics' },
          { icon: FileText, label: 'Assignments', path: '/assignments' },
          { icon: UserCheck, label: 'Attendance', path: '/attendance' },
        ];
      
      case 'admin':
        return [
          ...commonItems,
          { icon: Users, label: 'Students', path: '/students' },
          { icon: GraduationCap, label: 'Teachers', path: '/teachers' },
          { icon: BookOpen, label: 'Courses', path: '/courses' },
          { icon: BarChart3, label: 'Reports', path: '/reports' },
          { icon: Settings, label: 'Settings', path: '/settings' },
        ];
      
      default:
        return commonItems;
    }
  };

  const menuItems = getMenuItems();

  return (
    <div className="bg-white w-64 shadow-lg border-r border-gray-200">
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold text-gray-800">SMS</span>
        </div>
      </div>

      <nav className="mt-6">
        <ul className="space-y-1 px-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.path}>
                <a
                  href={item.path}
                  className="flex items-center space-x-3 px-4 py-3 text-gray-700 rounded-lg hover:bg-primary-50 hover:text-primary-700 transition-colors duration-200"
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-primary-50 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
              <span className="text-primary-600 font-semibold text-sm">
                {user?.name?.charAt(0)?.toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {user?.name}
              </p>
              <p className="text-xs text-gray-500 capitalize">
                {user?.role}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
