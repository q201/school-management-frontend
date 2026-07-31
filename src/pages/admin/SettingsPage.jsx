import React, { useState } from 'react';
import { Settings, School, Bell, Shield, Palette, Globe, Database, Save, Check, ChevronRight, Moon, Sun, Monitor } from 'lucide-react';

const SettingsPage = () => {
  const [activeSection, setActiveSection] = useState('school');
  const [saved, setSaved] = useState(false);

  const [schoolSettings, setSchoolSettings] = useState({
    name: 'Springfield Academy',
    email: 'admin@springfield.edu',
    phone: '+1 (555) 123-4567',
    address: '100 Education Lane, Springfield, IL 62701',
    website: 'www.springfieldacademy.edu',
    principal: 'Dr. James Anderson',
    established: '1985',
    type: 'Private',
    board: 'State Board'
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    attendanceAlerts: true,
    gradeUpdates: true,
    assignmentReminders: true,
    feeReminders: true,
    systemUpdates: false,
    parentAlerts: true
  });

  const [securitySettings, setSecuritySettings] = useState({
    twoFactor: false,
    sessionTimeout: '30',
    passwordExpiry: '90',
    minPasswordLength: '8',
    requireSpecialChars: true,
    loginAttempts: '5'
  });

  const [displaySettings, setDisplaySettings] = useState({
    theme: 'light',
    language: 'en',
    dateFormat: 'MM/DD/YYYY',
    timezone: 'America/Chicago',
    resultsPerPage: '25',
    compactMode: false
  });

  const [academicSettings, setAcademicSettings] = useState({
    gradingScale: 'percentage',
    passingScore: '60',
    maxCredits: '24',
    attendanceThreshold: '75',
    academicYear: '2024-2025',
    semesterSystem: 'semester'
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    // In a real app, this would persist to backend
    localStorage.setItem('school_settings', JSON.stringify({
      school: schoolSettings,
      notifications: notificationSettings,
      security: securitySettings,
      display: displaySettings,
      academic: academicSettings
    }));
  };

  const sections = [
    { id: 'school', label: 'School Profile', icon: School, description: 'Basic school information' },
    { id: 'academic', label: 'Academic', icon: Database, description: 'Grading and academic rules' },
    { id: 'notifications', label: 'Notifications', icon: Bell, description: 'Alert preferences' },
    { id: 'security', label: 'Security', icon: Shield, description: 'Authentication & access' },
    { id: 'display', label: 'Display', icon: Palette, description: 'Theme and appearance' },
  ];

  const ToggleSwitch = ({ enabled, onChange }) => (
    <button onClick={onChange}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${enabled ? 'bg-primary-600' : 'bg-gray-300'}`}>
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow ${enabled ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
            <p className="text-gray-600 mt-1">Configure school preferences and system settings</p>
          </div>
          <button onClick={handleSave}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
              saved ? 'bg-green-600 text-white' : 'bg-primary-600 text-white hover:bg-primary-700'
            }`}>
            {saved ? <Check className="w-5 h-5" /> : <Save className="w-5 h-5" />}
            <span>{saved ? 'Saved!' : 'Save Changes'}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            {sections.map(section => {
              const Icon = section.icon;
              return (
                <button key={section.id} onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left transition-colors border-l-2 ${
                    activeSection === section.id
                      ? 'bg-primary-50 border-primary-600 text-primary-700'
                      : 'border-transparent text-gray-700 hover:bg-gray-50'
                  }`}>
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{section.label}</p>
                    <p className="text-xs text-gray-500 truncate">{section.description}</p>
                  </div>
                  <ChevronRight className={`w-4 h-4 flex-shrink-0 ${activeSection === section.id ? 'text-primary-600' : 'text-gray-300'}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          {/* School Profile */}
          {activeSection === 'school' && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">School Profile</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  { label: 'School Name', key: 'name', type: 'text' },
                  { label: 'Email', key: 'email', type: 'email' },
                  { label: 'Phone', key: 'phone', type: 'tel' },
                  { label: 'Website', key: 'website', type: 'text' },
                  { label: 'Principal', key: 'principal', type: 'text' },
                  { label: 'Established', key: 'established', type: 'text' },
                  { label: 'School Type', key: 'type', type: 'select', options: ['Private', 'Public', 'Charter', 'International'] },
                  { label: 'Board', key: 'board', type: 'select', options: ['State Board', 'CBSE', 'ICSE', 'IB', 'Cambridge'] },
                ].map(field => (
                  <div key={field.key}>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">{field.label}</label>
                    {field.type === 'select' ? (
                      <select value={schoolSettings[field.key]}
                        onChange={(e) => setSchoolSettings({ ...schoolSettings, [field.key]: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm">
                        {field.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                      </select>
                    ) : (
                      <input type={field.type} value={schoolSettings[field.key]}
                        onChange={(e) => setSchoolSettings({ ...schoolSettings, [field.key]: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
                    )}
                  </div>
                ))}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Address</label>
                  <textarea value={schoolSettings.address} rows={2}
                    onChange={(e) => setSchoolSettings({ ...schoolSettings, address: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
                </div>
              </div>
            </div>
          )}

          {/* Academic Settings */}
          {activeSection === 'academic' && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Academic Settings</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Grading Scale</label>
                  <select value={academicSettings.gradingScale}
                    onChange={(e) => setAcademicSettings({ ...academicSettings, gradingScale: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm">
                    <option value="percentage">Percentage (0-100%)</option>
                    <option value="letter">Letter Grade (A-F)</option>
                    <option value="gpa">GPA (0.0-4.0)</option>
                    <option value="cgpa">CGPA (0.0-10.0)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Passing Score (%)</label>
                  <input type="number" value={academicSettings.passingScore}
                    onChange={(e) => setAcademicSettings({ ...academicSettings, passingScore: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Max Credits per Semester</label>
                  <input type="number" value={academicSettings.maxCredits}
                    onChange={(e) => setAcademicSettings({ ...academicSettings, maxCredits: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Attendance Threshold (%)</label>
                  <input type="number" value={academicSettings.attendanceThreshold}
                    onChange={(e) => setAcademicSettings({ ...academicSettings, attendanceThreshold: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Academic Year</label>
                  <input type="text" value={academicSettings.academicYear}
                    onChange={(e) => setAcademicSettings({ ...academicSettings, academicYear: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Term System</label>
                  <select value={academicSettings.semesterSystem}
                    onChange={(e) => setAcademicSettings({ ...academicSettings, semesterSystem: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm">
                    <option value="semester">Semester (2 terms)</option>
                    <option value="trimester">Trimester (3 terms)</option>
                    <option value="quarter">Quarter (4 terms)</option>
                    <option value="annual">Annual</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Notifications */}
          {activeSection === 'notifications' && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Notification Preferences</h2>
              <div className="space-y-1">
                {[
                  { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive email notifications for important updates' },
                  { key: 'smsNotifications', label: 'SMS Notifications', desc: 'Get SMS alerts for urgent notifications' },
                  { key: 'attendanceAlerts', label: 'Attendance Alerts', desc: 'Notify when student attendance drops below threshold' },
                  { key: 'gradeUpdates', label: 'Grade Updates', desc: 'Send notifications when grades are published' },
                  { key: 'assignmentReminders', label: 'Assignment Reminders', desc: 'Remind students before assignment deadlines' },
                  { key: 'feeReminders', label: 'Fee Reminders', desc: 'Send payment reminders for pending dues' },
                  { key: 'parentAlerts', label: 'Parent Alerts', desc: 'Keep parents informed about student activities' },
                  { key: 'systemUpdates', label: 'System Updates', desc: 'Notify about system maintenance and updates' },
                ].map(item => (
                  <div key={item.key} className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition-colors">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{item.label}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                    </div>
                    <ToggleSwitch enabled={notificationSettings[item.key]}
                      onChange={() => setNotificationSettings({ ...notificationSettings, [item.key]: !notificationSettings[item.key] })} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Security */}
          {activeSection === 'security' && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Security Settings</h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Two-Factor Authentication</p>
                    <p className="text-xs text-gray-500 mt-0.5">Add an extra layer of security to accounts</p>
                  </div>
                  <ToggleSwitch enabled={securitySettings.twoFactor}
                    onChange={() => setSecuritySettings({ ...securitySettings, twoFactor: !securitySettings.twoFactor })} />
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Require Special Characters</p>
                    <p className="text-xs text-gray-500 mt-0.5">Passwords must contain special characters</p>
                  </div>
                  <ToggleSwitch enabled={securitySettings.requireSpecialChars}
                    onChange={() => setSecuritySettings({ ...securitySettings, requireSpecialChars: !securitySettings.requireSpecialChars })} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Session Timeout (minutes)</label>
                    <input type="number" value={securitySettings.sessionTimeout}
                      onChange={(e) => setSecuritySettings({ ...securitySettings, sessionTimeout: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Password Expiry (days)</label>
                    <input type="number" value={securitySettings.passwordExpiry}
                      onChange={(e) => setSecuritySettings({ ...securitySettings, passwordExpiry: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Min Password Length</label>
                    <input type="number" value={securitySettings.minPasswordLength}
                      onChange={(e) => setSecuritySettings({ ...securitySettings, minPasswordLength: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Max Login Attempts</label>
                    <input type="number" value={securitySettings.loginAttempts}
                      onChange={(e) => setSecuritySettings({ ...securitySettings, loginAttempts: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Display */}
          {activeSection === 'display' && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Display Settings</h2>
              <div className="space-y-6">
                {/* Theme Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Theme</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'light', label: 'Light', icon: Sun },
                      { id: 'dark', label: 'Dark', icon: Moon },
                      { id: 'system', label: 'System', icon: Monitor },
                    ].map(theme => {
                      const Icon = theme.icon;
                      return (
                        <button key={theme.id} onClick={() => setDisplaySettings({ ...displaySettings, theme: theme.id })}
                          className={`p-4 rounded-lg border-2 text-center transition-all ${
                            displaySettings.theme === theme.id
                              ? 'border-primary-500 bg-primary-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}>
                          <Icon className={`w-6 h-6 mx-auto mb-2 ${displaySettings.theme === theme.id ? 'text-primary-600' : 'text-gray-400'}`} />
                          <p className={`text-sm font-medium ${displaySettings.theme === theme.id ? 'text-primary-700' : 'text-gray-600'}`}>{theme.label}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Language</label>
                    <select value={displaySettings.language}
                      onChange={(e) => setDisplaySettings({ ...displaySettings, language: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm">
                      <option value="en">English</option>
                      <option value="hi">Hindi</option>
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                      <option value="ar">Arabic</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Date Format</label>
                    <select value={displaySettings.dateFormat}
                      onChange={(e) => setDisplaySettings({ ...displaySettings, dateFormat: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm">
                      <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                      <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                      <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Timezone</label>
                    <select value={displaySettings.timezone}
                      onChange={(e) => setDisplaySettings({ ...displaySettings, timezone: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm">
                      <option value="America/New_York">Eastern Time (ET)</option>
                      <option value="America/Chicago">Central Time (CT)</option>
                      <option value="America/Denver">Mountain Time (MT)</option>
                      <option value="America/Los_Angeles">Pacific Time (PT)</option>
                      <option value="Asia/Kolkata">India Standard Time (IST)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Results Per Page</label>
                    <select value={displaySettings.resultsPerPage}
                      onChange={(e) => setDisplaySettings({ ...displaySettings, resultsPerPage: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm">
                      <option value="10">10</option>
                      <option value="25">25</option>
                      <option value="50">50</option>
                      <option value="100">100</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Compact Mode</p>
                    <p className="text-xs text-gray-500 mt-0.5">Reduce spacing for more data on screen</p>
                  </div>
                  <ToggleSwitch enabled={displaySettings.compactMode}
                    onChange={() => setDisplaySettings({ ...displaySettings, compactMode: !displaySettings.compactMode })} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
