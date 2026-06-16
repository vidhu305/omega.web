import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import DirectoryView from './components/DirectoryView';
import CalendarView from './components/CalendarView';
import ContactView from './components/ContactView';
import PortalView from './components/PortalView';
import { 
  INITIAL_ANNOUNCEMENTS, 
  INITIAL_EVENTS, 
  INITIAL_FACULTY, 
  INITIAL_STUDENTS, 
  INITIAL_INQUIRIES 
} from './data/initialData';
import { Announcement, CalendarEvent, Faculty, Student, ContactInquiry } from './types';

export default function App() {
  // Navigation Track: 'home' | 'about' | 'directory' | 'calendar' | 'contact' | 'portal'
  const [activeTab, setActiveTab] = useState<string>('home');

  // Persistent States synced to Local Storage
  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const saved = localStorage.getItem('omega_announcements');
    return saved ? JSON.parse(saved) : INITIAL_ANNOUNCEMENTS;
  });

  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    const saved = localStorage.getItem('omega_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('omega_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() => {
    const saved = localStorage.getItem('omega_inquiries');
    return saved ? JSON.parse(saved) : INITIAL_INQUIRIES;
  });

  const [faculty] = useState<Faculty[]>(INITIAL_FACULTY);

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('omega_is_authenticated') === 'true';
  });

  const [currentUser, setCurrentUser] = useState<{ role: 'admin' | 'student'; id: string; name: string } | null>(() => {
    const saved = localStorage.getItem('omega_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Keep Sync with local storage using state effects
  useEffect(() => {
    localStorage.setItem('omega_announcements', JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem('omega_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('omega_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('omega_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem('omega_is_authenticated', String(isAuthenticated));
    if (currentUser) {
      localStorage.setItem('omega_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('omega_current_user');
    }
  }, [isAuthenticated, currentUser]);

  // Auth Handlers
  const handleLogin = (role: 'admin' | 'student', identifier: string): boolean => {
    if (role === 'admin') {
      setIsAuthenticated(true);
      setCurrentUser({ id: 'admin', role: 'admin', name: 'Dr. Helen Vance' });
      setActiveTab('portal');
      return true;
    } else {
      const match = students.find(s => s.id === identifier);
      if (match) {
        setIsAuthenticated(true);
        setCurrentUser({ id: match.id, role: 'student', name: match.name });
        setActiveTab('portal');
        return true;
      }
    }
    return false;
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    localStorage.removeItem('omega_is_authenticated');
    localStorage.removeItem('omega_current_user');
    setActiveTab('home');
  };

  // Inquiry Appender
  const handleAddInquiry = (inq: Omit<ContactInquiry, 'id' | 'date'>) => {
    const newInquiry: ContactInquiry = {
      ...inq,
      id: 'inq-' + Date.now(),
      date: new Date().toISOString().split('T')[0]
    };
    setInquiries([newInquiry, ...inquiries]);
  };

  // Student updates (for administrator adjustments)
  const handleUpdateStudent = (updatedStudent: Student) => {
    const revised = students.map(s => s.id === updatedStudent.id ? updatedStudent : s);
    setStudents(revised);
  };

  // Announcements Administrators actions
  const handleAddAnnouncement = (ann: Announcement) => {
    setAnnouncements([ann, ...announcements]);
  };

  const handleDeleteAnnouncement = (id: string) => {
    setAnnouncements(announcements.filter(a => a.id !== id));
  };

  // Events Calendar admin actions
  const handleAddEvent = (ev: CalendarEvent) => {
    setEvents([ev, ...events]);
  };

  const handleDeleteEvent = (id: string) => {
    setEvents(events.filter(e => e.id !== id));
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/30 text-slate-800 antialiased">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isAuthenticated={isAuthenticated}
        currentUser={currentUser}
        onLogout={handleLogout}
        onOpenLogin={() => setActiveTab('portal')}
      />

      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView 
            announcements={announcements} 
            events={events} 
            onNavigate={setActiveTab} 
          />
        )}
        {activeTab === 'about' && <AboutView />}
        {activeTab === 'directory' && <DirectoryView faculty={faculty} />}
        {activeTab === 'calendar' && <CalendarView events={events} />}
        {activeTab === 'contact' && <ContactView onAddInquiry={handleAddInquiry} />}
        {activeTab === 'portal' && (
          <PortalView
            students={students}
            onUpdateStudent={handleUpdateStudent}
            announcements={announcements}
            onAddAnnouncement={handleAddAnnouncement}
            onDeleteAnnouncement={handleDeleteAnnouncement}
            events={events}
            onAddEvent={handleAddEvent}
            onDeleteEvent={handleDeleteEvent}
            inquiries={inquiries}
            isAuthenticated={isAuthenticated}
            currentUser={currentUser}
            onLogin={handleLogin}
            onLogout={handleLogout}
          />
        )}
      </main>

      <Footer onNavigate={setActiveTab} />
    </div>
  );
}
