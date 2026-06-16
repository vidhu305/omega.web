import React, { useState } from 'react';
import { 
  Student, Announcement, CalendarEvent, ContactInquiry, Faculty, 
  GradeRecord, AttendanceRecord 
} from '../types';
import { 
  KeyRound, Users, User, Calendar, Plus, Trash2, Mail, Inbox, 
  AlertCircle, ShieldCheck, CheckCircle2, Award, ClipboardList, BookOpen, Clock 
} from 'lucide-react';
import { motion } from 'motion/react';

interface PortalViewProps {
  students: Student[];
  onUpdateStudent: (updatedStudent: Student) => void;
  announcements: Announcement[];
  onAddAnnouncement: (announcement: Announcement) => void;
  onDeleteAnnouncement: (id: string) => void;
  events: CalendarEvent[];
  onAddEvent: (event: CalendarEvent) => void;
  onDeleteEvent: (id: string) => void;
  inquiries: ContactInquiry[];
  isAuthenticated: boolean;
  currentUser: { role: 'admin' | 'student'; id: string; name: string } | null;
  onLogin: (role: 'admin' | 'student', identifier: string) => boolean;
  onLogout: () => void;
}

export default function PortalView({
  students,
  onUpdateStudent,
  announcements,
  onAddAnnouncement,
  onDeleteAnnouncement,
  events,
  onAddEvent,
  onDeleteEvent,
  inquiries,
  isAuthenticated,
  currentUser,
  onLogin,
  onLogout,
}: PortalViewProps) {
  // Login State
  const [loginRole, setLoginRole] = useState<'student' | 'admin'>('student');
  const [password, setPassword] = useState(''); // for admin
  const [selectedStudentId, setSelectedStudentId] = useState(''); // for student login
  const [loginError, setLoginError] = useState('');

  // Admin view dynamic tabs selection
  const [adminTab, setAdminTab] = useState<'students' | 'announcements' | 'events' | 'inquiries'>('students');

  // Selected Student being edited under Admin tab
  const [activeAdminStudentId, setActiveAdminStudentId] = useState<string>(students[0]?.id || '');
  
  // Announcement creator states
  const [newAnnTitle, setNewAnnTitle] = useState('');
  const [newAnnContent, setNewAnnContent] = useState('');
  const [newAnnCategory, setNewAnnCategory] = useState<'urgent' | 'general' | 'academic'>('general');

  // Event creator states
  const [newEvTitle, setNewEvTitle] = useState('');
  const [newEvDesc, setNewEvDesc] = useState('');
  const [newEvDate, setNewEvDate] = useState('');
  const [newEvTime, setNewEvTime] = useState('');
  const [newEvLoc, setNewEvLoc] = useState('');
  const [newEvCat, setNewEvCat] = useState<'academic' | 'sports' | 'arts' | 'holiday'>('academic');

  // Individual Subject Editors under Admin student selection
  const [editingSubject, setEditingSubject] = useState<string>('Mathematics');
  const [editScore, setEditScore] = useState<number>(90);
  const [editGrade, setEditGrade] = useState<string>('A');
  const [editComment, setEditComment] = useState<string>('');

  // Quick Attendance Form states
  const [attDate, setAttDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [attStatus, setAttStatus] = useState<AttendanceRecord['status']>('Present');

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (loginRole === 'admin') {
      if (password === 'admin') {
        onLogin('admin', 'admin-account');
      } else {
        setLoginError('Incorrect administrative security credential passcodes. Hint: use password "admin"');
      }
    } else {
      if (!selectedStudentId) {
        setLoginError('Please select a student record to continue.');
        return;
      }
      const s = students.find(x => x.id === selectedStudentId);
      if (s) {
        onLogin('student', s.id);
      } else {
        setLoginError('Student profile record not found.');
      }
    }
  };

  const currentStudentData = currentUser && currentUser.role === 'student'
    ? students.find(s => s.id === currentUser.id)
    : null;

  const adminSelectedStudent = students.find(s => s.id === activeAdminStudentId) || students[0];

  // Admin action: updates grade record
  const saveGradeChange = () => {
    if (!adminSelectedStudent) return;
    const updatedGrades = { ...adminSelectedStudent.grades };
    updatedGrades[editingSubject] = {
      score: Number(editScore),
      grade: editGrade,
      comments: editComment
    };

    // calculate new mock GPA points
    const numericScores = Object.values(updatedGrades).map(g => g.score);
    const avgScore = numericScores.reduce((a, b) => a + b, 0) / numericScores.length;
    const calculatedGpa = Math.round((avgScore / 25) * 100) / 100;

    onUpdateStudent({
      ...adminSelectedStudent,
      grades: updatedGrades,
      gpa: Math.min(4.0, calculatedGpa)
    });

    setEditComment('');
    alert(`Grades for "${editingSubject}" saved successfully!`);
  };

  // Admin action: Logs custom attendance date
  const submitAttendanceLog = () => {
    if (!adminSelectedStudent || !attDate) return;
    
    // check if key date already logged
    const existing = adminSelectedStudent.attendance.filter(a => a.date !== attDate);
    const updatedLog: AttendanceRecord[] = [
      { date: attDate, status: attStatus },
      ...existing
    ].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    // re-calculate overall attendance rates
    const totalCount = updatedLog.length;
    const presentCount = updatedLog.filter(a => a.status === 'Present' || a.status === 'Excused' || a.status === 'Late').length;
    const calculatedRate = Math.round((presentCount / totalCount) * 100);

    onUpdateStudent({
      ...adminSelectedStudent,
      attendance: updatedLog,
      attendanceRate: calculatedRate
    });

    alert(`Attendance logged as ${attStatus} for date ${attDate}!`);
  };

  // Admin action: Post announcement
  const createAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnTitle.trim() || !newAnnContent.trim()) {
      alert('Announcement parameters can not be blank.');
      return;
    }

    onAddAnnouncement({
      id: 'ann-' + Date.now(),
      title: newAnnTitle,
      content: newAnnContent,
      category: newAnnCategory,
      date: new Date().toISOString().split('T')[0]
    });

    setNewAnnTitle('');
    setNewAnnContent('');
    setNewAnnCategory('general');
    alert('Announcement created! It is now live on the homepage.');
  };

  // Admin action: Post event
  const createEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvTitle.trim() || !newEvDesc.trim() || !newEvDate || !newEvTime) {
      alert('Event criteria fields must be fully populated.');
      return;
    }

    onAddEvent({
      id: 'ev-' + Date.now(),
      title: newEvTitle,
      description: newEvDesc,
      date: newEvDate,
      time: newEvTime,
      location: newEvLoc || 'Main Hall',
      category: newEvCat
    });

    setNewEvTitle('');
    setNewEvDesc('');
    setNewEvDate('');
    setNewEvTime('');
    setNewEvLoc('');
    alert('Event published successfully! Listed inside calendars.');
  };

  // Login Screen if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-xl border border-slate-150 bg-white p-6 shadow-md space-y-6">
          <div className="text-center space-y-1.5">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-amber-400">
              <KeyRound className="h-6 w-6" />
            </div>
            <h2 className="font-serif text-2xl font-bold tracking-tight text-slate-900">
              Omega Portal Security login
            </h2>
            <p className="text-xs text-slate-500 font-light">
              Access administrative trackers, edit core student transcripts, attendances, or announcements.
            </p>
          </div>

          {/* Role Switching selection */}
          <div className="grid grid-cols-2 gap-2 bg-slate-50 p-1 rounded-lg">
            <button
              id="switch-role-student"
              onClick={() => {
                setLoginRole('student');
                setLoginError('');
              }}
              className={`rounded-md py-2 text-xs font-semibold uppercase tracking-wider text-center transition ${
                loginRole === 'student' ? 'bg-white text-slate-900 shadow-xs font-bold' : 'text-slate-500'
              }`}
            >
              Student / Parent
            </button>
            <button
              id="switch-role-admin"
              onClick={() => {
                setLoginRole('admin');
                setLoginError('');
              }}
              className={`rounded-md py-2 text-xs font-semibold uppercase tracking-wider text-center transition ${
                loginRole === 'admin' ? 'bg-white text-slate-900 shadow-xs font-bold' : 'text-slate-500'
              }`}
            >
              Administrator
            </button>
          </div>

          {loginError && (
            <div className="rounded-md bg-red-50 border border-red-200 p-3 text-xs font-semibold text-red-800 flex items-start space-x-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            {loginRole === 'student' ? (
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide">
                  Select Student Account
                </label>
                <div className="space-y-2">
                  <select
                    id="student-login-select"
                    value={selectedStudentId}
                    onChange={(e) => setSelectedStudentId(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 py-3 px-3 text-sm outline-hidden focus:border-amber-400"
                    required
                  >
                    <option value="">-- Choose Account --</option>
                    {students.map((st) => (
                      <option key={st.id} value={st.id}>
                        {st.name} ({st.gradeLevel}) - {st.studentId}
                      </option>
                    ))}
                  </select>
                  
                  {/* Demo Help Note */}
                  <div className="rounded-lg bg-amber-50 p-3 text-[11px] text-amber-900 leading-relaxed font-light">
                    <strong>Demo Passcode Note:</strong> Students don\'t require a security password for this demo. Selecting Alexander Sterling or Chloe from the box activates client-side view logs dynamically.
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <label htmlFor="admin-pass" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
                    Security Password Key
                  </label>
                  <input
                    type="password"
                    id="admin-pass"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password passcode..."
                    className="w-full rounded-lg border border-slate-200 py-3 px-3 text-sm outline-hidden focus:border-amber-400"
                    required
                  />
                </div>
                
                <div className="rounded-lg bg-indigo-50 border border-indigo-100 p-3 text-[11px] text-indigo-900 leading-normal font-light">
                  <strong>Sandbox Admin Key:</strong> Standard access key is <strong>admin</strong>. This allows full control over edit logs, events posting and announcements.
                </div>
              </div>
            )}

            <button
              type="submit"
              id="portal-auth-btn"
              className="w-full rounded-lg bg-slate-900 py-3 text-sm font-semibold text-amber-400 hover:bg-slate-800 transition"
            >
              Sign-In to Workspace Portal
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // STUDENT PORTAL COMPONENT VIEW
  // ----------------------------------------------------
  if (currentUser.role === 'student' && currentStudentData) {
    const s = currentStudentData;
    return (
      <div className="mx-auto max-w-5xl px-4 py-8 space-y-8">
        
        {/* Welcome Block Banner */}
        <div className="rounded-xl bg-slate-900 text-white p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 academic-gradient">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400">Omega Portal Terminal #Active</span>
            <h2 className="font-serif text-2xl font-bold">{s.name}</h2>
            <p className="text-xs text-slate-400">{s.gradeLevel} | Registry ID: {s.studentId}</p>
          </div>
          
          <button 
            id="student-logout-btn"
            onClick={onLogout}
            className="rounded-lg bg-white/10 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-white/15 transition border border-white/5"
          >
            Terminal Sign-Out
          </button>
        </div>

        {/* Dynamic GPA & Attendance Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-2xs flex items-center space-x-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block font-medium">Cumulative GPA Score</span>
              <h4 className="text-xl font-bold text-slate-950 font-serif mt-0.5">{s.gpa.toFixed(2)} / 4.00</h4>
            </div>
          </div>

          <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-2xs flex items-center space-x-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block font-medium">Core Attendance Rate</span>
              <h4 className="text-xl font-bold text-slate-950 mt-0.5 font-serif">{s.attendanceRate}% Logged</h4>
            </div>
          </div>

          <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-2xs flex items-center space-x-4 sm:col-span-2 lg:col-span-1">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
              <ClipboardList className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block font-medium">Evaluated Subjects</span>
              <h4 className="text-xl font-bold text-slate-950 mt-0.5 font-serif">{Object.keys(s.grades).length} Courses</h4>
            </div>
          </div>
        </div>

        {/* Grades Ledger Sheet */}
        <div className="rounded-xl border border-slate-100 bg-white shadow-sm overflow-hidden">
          <div className="border-b border-slate-100 bg-slate-50 px-5 py-4">
            <h3 className="font-serif font-bold text-slate-900 text-lg">Academic Transcripts (Gradebook)</h3>
            <p className="text-xs text-slate-500 font-light mt-0.5">Updated on official examination periods. Includes educator critiques.</p>
          </div>

          <table className="w-full text-left border-collapse table-fixed">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50 text-[10px] font-bold text-slate-450 uppercase font-mono tracking-wider">
                <th className="px-5 py-3 w-1/3">Course Title</th>
                <th className="px-5 py-3 w-1/6">Score %</th>
                <th className="px-5 py-3 w-1/6">Grade</th>
                <th className="px-5 py-3 w-2/5">Educator commentary</th>
              </tr>
            </thead>
            <tbody className="text-xs divide-y divide-slate-50">
              {Object.entries(s.grades).map(([subject, info]) => (
                <tr key={subject} className="hover:bg-slate-50/50">
                  <td className="px-5 py-4 font-semibold text-slate-950 truncate">{subject}</td>
                  <td className="px-5 py-4 font-mono font-medium">{info.score}%</td>
                  <td className="px-5 py-4">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-amber-50 text-[10px] font-bold text-amber-800 border border-amber-200">
                      {info.grade}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-600 line-clamp-2 md:line-clamp-none leading-relaxed font-light">{info.comments || 'No critique logged.'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Detailed Attendance Ticker Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* List of past logged entries */}
          <div className="rounded-xl border border-slate-100 bg-white shadow-sm overflow-hidden">
            <div className="border-b border-slate-100 bg-slate-50 px-5 py-3">
              <h3 className="font-serif font-bold text-slate-900 text-sm">Attendance Chronicle</h3>
            </div>
            <div className="divide-y divide-slate-50 max-h-80 overflow-y-auto">
              {s.attendance.length === 0 ? (
                <p className="p-4 text-xs italic text-slate-500 text-center">No attendance recorded at this time.</p>
              ) : (
                s.attendance.map((att, i) => (
                  <div key={i} className="flex items-center justify-between px-5 py-3 text-xs">
                    <span className="text-slate-500 font-mono font-medium">{att.date}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                      att.status === 'Present' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' :
                      att.status === 'Late' ? 'bg-amber-50 text-amber-800 border border-amber-200' :
                      att.status === 'Absent' ? 'bg-red-50 text-red-800 border border-red-200' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {att.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Contact help center sidebar */}
          <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-2xs space-y-4">
            <h4 className="font-serif font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">Academic Advising</h4>
            <p className="text-xs text-slate-500 leading-normal font-light">
              We highly encourage dialoging with Dr. Helen Vance or Marcus Brody if score metrics or personal status metrics have questions.
            </p>
            <div className="rounded-lg bg-orange-50/50 p-4 border border-orange-100 text-[11px] text-slate-700 leading-relaxed space-y-2">
              <p className="font-semibold text-slate-900">Are grades instantly published?</p>
              <p className="font-light">
                Gradebook transcripts are released directly under local administrative oversight. If updates are made by course coordinators, changes instantly synchronize.
              </p>
            </div>
          </div>

        </div>

      </div>
    );
  }

  // ----------------------------------------------------
  // ADMIN PORTAL VIEW WITH LOGICAL SUB-TABS
  // ----------------------------------------------------
  if (currentUser.role === 'admin') {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
        
        {/* Title row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-150 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <ShieldCheck className="h-5 w-5 text-amber-500" />
              <span className="text-xs font-mono font-bold text-amber-600 uppercase tracking-wider">Metropolis Hub Administrator Logged</span>
            </div>
            <h1 className="font-serif text-2xl font-bold text-slate-950 sm:text-3xl mt-1">Omega Office Management Console</h1>
          </div>
          
          <button 
            id="admin-logout-btn"
            onClick={onLogout}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition"
          >
            Admin Sign-Out
          </button>
        </div>

        {/* Secondary admin tab row */}
        <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-4">
          {[
            { label: 'Grades & Attendance', value: 'students', icon: <Users className="h-3.5 w-3.5" /> },
            { label: 'Campus Announcements', value: 'announcements', icon: <AlertCircle className="h-3.5 w-3.5" /> },
            { label: 'Syllabus Calendar Events', value: 'events', icon: <Calendar className="h-3.5 w-3.5" /> },
            { label: 'Contact Inquiries', value: 'inquiries', icon: <Inbox className="h-3.5 w-3.5" /> },
          ].map((tab) => (
            <button
              key={tab.value}
              id={`admin-tab-${tab.value}`}
              onClick={() => setAdminTab(tab.value as any)}
              className={`flex items-center space-x-2 rounded-lg px-4 py-2 text-xs font-semibold tracking-wide border transition ${
                adminTab === tab.value
                  ? 'bg-slate-900 border-slate-800 text-amber-400 font-bold'
                  : 'bg-white border-slate-200 text-slate-650 hover:bg-slate-50'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* --------------------------------------------------
            GRID TAB Content 1: Students GPA & Grades updates
           -------------------------------------------------- */}
        {adminTab === 'students' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Student selection index list */}
            <div className="lg:col-span-4 rounded-xl border border-slate-150 bg-white shadow-xs overflow-hidden">
              <div className="border-b border-slate-150 bg-slate-50 px-4 py-3">
                <h3 className="text-xs font-bold font-mono tracking-wider text-slate-500 uppercase">Student Ledgers ({students.length})</h3>
              </div>
              <div className="divide-y divide-slate-50 max-h-96 overflow-y-auto">
                {students.map((st) => (
                  <div
                    key={st.id}
                    id={`student-sel-card-${st.id}`}
                    onClick={() => setActiveAdminStudentId(st.id)}
                    className={`p-4 cursor-pointer text-xs transition ${
                      activeAdminStudentId === st.id ? 'bg-amber-50/50 border-r-4 border-amber-500 font-bold' : 'hover:bg-slate-50/30'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-slate-950 font-semibold">{st.name}</h4>
                      <span className="font-mono text-slate-400 text-[10px]">{st.studentId}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 font-light pr-2">
                      <span>{st.gradeLevel}</span>
                      <span>GPA: {st.gpa.toFixed(2)} | Att: {st.attendanceRate}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Editing Pane */}
            <div className="lg:col-span-8 space-y-6">
              {adminSelectedStudent && (
                <div className="rounded-xl border border-slate-150 bg-white p-6 shadow-xs space-y-6">
                  
                  {/* Select header summaries */}
                  <div className="border-b border-slate-100 pb-4">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-amber-600 font-mono">Modifying Logbooks</span>
                    <h2 className="font-serif text-xl font-bold text-slate-950">{adminSelectedStudent.name}</h2>
                    <p className="text-xs text-slate-500 mt-0.5">{adminSelectedStudent.gradeLevel} | Registry: {adminSelectedStudent.studentId}</p>
                  </div>

                  {/* Grades update inline layout */}
                  <div className="bg-slate-50 p-4 rounded-lg space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">1. Modify Academic Subject Grades</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Subject</label>
                        <select
                          id="admin-subject-select"
                          value={editingSubject}
                          onChange={(e) => setEditingSubject(e.target.value)}
                          className="w-full rounded bg-white border border-slate-200 py-1.5 px-2 text-xs"
                        >
                          {['Mathematics', 'Sciences', 'Humanities', 'Languages', 'Arts'].map(sub => (
                            <option key={sub} value={sub}>{sub}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Score %</label>
                        <input
                          type="number"
                          id="admin-score-input"
                          min="0"
                          max="100"
                          value={editScore}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setEditScore(val);
                            // auto set typical letter grade criteria
                            if (val >= 90) setEditGrade('A');
                            else if (val >= 80) setEditGrade('B');
                            else if (val >= 70) setEditGrade('C');
                            else if (val >= 60) setEditGrade('D');
                            else setEditGrade('F');
                          }}
                          className="w-full rounded bg-white border border-slate-200 py-1.5 px-2 text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Grade Letter</label>
                        <input
                          type="text"
                          id="admin-grade-input"
                          value={editGrade}
                          onChange={(e) => setEditGrade(e.target.value)}
                          className="w-full rounded bg-white border border-slate-200 py-1.5 px-2 text-xs uppercase"
                        />
                      </div>

                      <div className="flex items-end">
                        <button
                          type="button"
                          id="save-grade-btn"
                          onClick={saveGradeChange}
                          className="w-full rounded bg-slate-900 py-1.5 px-3 text-xs font-semibold text-amber-400 hover:bg-slate-800"
                        >
                          Save Score
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Critique Comment</label>
                      <input
                        type="text"
                        id="admin-comment-input"
                        value={editComment}
                        onChange={(e) => setEditComment(e.target.value)}
                        placeholder="Add brief educator remarks..."
                        className="w-full rounded bg-white border border-slate-200 py-1.5 px-3 text-xs"
                      />
                    </div>
                  </div>

                  {/* Attendance logged custom values layout */}
                  <div className="bg-slate-50 p-4 rounded-lg space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">2. Log New Daily Attendance Record</h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Calendar Date</label>
                        <input
                          type="date"
                          id="admin-att-date"
                          value={attDate}
                          onChange={(e) => setAttDate(e.target.value)}
                          className="w-full rounded bg-white border border-slate-200 py-1.5 px-2 text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Attendance Status</label>
                        <select
                          id="admin-att-status"
                          value={attStatus}
                          onChange={(e) => setAttStatus(e.target.value as any)}
                          className="w-full rounded bg-white border border-slate-200 py-1.5 px-2 text-xs"
                        >
                          <option value="Present">Present</option>
                          <option value="Late">Late</option>
                          <option value="Absent">Absent</option>
                          <option value="Excused">Excused</option>
                        </select>
                      </div>

                      <div>
                        <button
                          type="button"
                          id="save-attendance-btn"
                          onClick={submitAttendanceLog}
                          className="w-full rounded bg-indigo-700 py-1.5 px-3 text-xs font-semibold text-white hover:bg-indigo-650"
                        >
                          Submit Record
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              )}
            </div>

          </div>
        )}

        {/* --------------------------------------------------
            GRID TAB Content 2: announcements creation
           -------------------------------------------------- */}
        {adminTab === 'announcements' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Creator form */}
            <div className="rounded-xl border border-slate-150 bg-white p-6 shadow-xs">
              <h3 className="font-serif font-bold text-lg text-slate-900 border-b pb-2 mb-4">Post Announcement</h3>
              <form onSubmit={createAnnouncement} className="space-y-4 text-xs font-medium text-slate-700">
                <div>
                  <label className="block uppercase tracking-wider text-[10px] font-bold mb-1.5">Announcement Title</label>
                  <input
                    type="text"
                    id="new-ann-title"
                    value={newAnnTitle}
                    onChange={(e) => setNewAnnTitle(e.target.value)}
                    placeholder="e.g. Science Fair Registration Open"
                    className="w-full rounded border border-slate-200 py-2.5 px-3 font-normal text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block uppercase tracking-wider text-[10px] font-bold mb-1.5">Announcement Category</label>
                  <select
                    id="new-ann-category"
                    value={newAnnCategory}
                    onChange={(e) => setNewAnnCategory(e.target.value as any)}
                    className="w-full rounded border border-slate-200 py-2.5 px-3 text-sm"
                  >
                    <option value="urgent">Urgent Banner Displays Red on Homepage</option>
                    <option value="general">General update parameters</option>
                    <option value="academic">Academic syllabus alerts</option>
                  </select>
                </div>

                <div>
                  <label className="block uppercase tracking-wider text-[10px] font-bold mb-1.5">Detailed Message Content</label>
                  <textarea
                    id="new-ann-content"
                    rows={4}
                    value={newAnnContent}
                    onChange={(e) => setNewAnnContent(e.target.value)}
                    placeholder="State detailed guidelines carefully..."
                    className="w-full rounded border border-slate-200 py-2.5 px-3 font-normal text-sm"
                    required
                  />
                </div>

                <button
                  type="submit"
                  id="create-ann-btn"
                  className="w-full rounded bg-slate-900 py-3 font-bold text-amber-400 hover:bg-slate-800"
                >
                  Publish Announcement
                </button>
              </form>
            </div>

            {/* List and deletor */}
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-base text-slate-900 border-b pb-1.5">Existing Announcements ({announcements.length})</h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {announcements.map((ann) => (
                  <div key={ann.id} className="rounded-lg border bg-white p-4 flex gap-4 justify-between items-start">
                    <div>
                      <div className="flex items-center space-x-2 text-[10px]">
                        <span className={`px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                          ann.category === 'urgent' ? 'bg-red-100 text-red-800' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {ann.category}
                        </span>
                        <span className="text-slate-400 font-mono">{ann.date}</span>
                      </div>
                      <h4 className="font-semibold text-slate-950 text-sm mt-1">{ann.title}</h4>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">{ann.content}</p>
                    </div>

                    <button
                      id={`delete-ann-${ann.id}`}
                      onClick={() => onDeleteAnnouncement(ann.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1.5 rounded transition shrink-0"
                      title="Delete Announcement"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* --------------------------------------------------
            GRID TAB Content 3: calendar events creation
           -------------------------------------------------- */}
        {adminTab === 'events' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Form */}
            <div className="rounded-xl border border-slate-150 bg-white p-6 shadow-xs">
              <h3 className="font-serif font-bold text-lg text-slate-900 border-b pb-2 mb-4">Syllabus Event Creator</h3>
              <form onSubmit={createEvent} className="space-y-4 text-xs font-semibold text-slate-700">
                <div>
                  <label className="block mb-1.5">Event Title</label>
                  <input
                    type="text"
                    id="new-event-title"
                    value={newEvTitle}
                    onChange={(e) => setNewEvTitle(e.target.value)}
                    placeholder="e.g. Science Fair Showcase Finals"
                    className="w-full rounded border border-slate-200 py-2 px-3 font-normal text-sm"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block mb-1.5">Calendar Date</label>
                    <input
                      type="date"
                      id="new-event-date"
                      value={newEvDate}
                      onChange={(e) => setNewEvDate(e.target.value)}
                      className="w-full rounded border border-slate-200 py-2 px-3 text-sm font-normal"
                      required
                    />
                  </div>
                  <div>
                    <label className="block mb-1.5">Hours (Time Span)</label>
                    <input
                      type="text"
                      id="new-event-time"
                      value={newEvTime}
                      onChange={(e) => setNewEvTime(e.target.value)}
                      placeholder="e.g. 09:00 AM - 12:00 PM"
                      className="w-full rounded border border-slate-200 py-2 px-3 text-xs font-normal"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block mb-1.5">Syllabus Category</label>
                    <select
                      id="new-event-cat"
                      value={newEvCat}
                      onChange={(e) => setNewEvCat(e.target.value as any)}
                      className="w-full rounded border border-slate-200 py-2.5 px-3 text-sm"
                    >
                      <option value="academic">Academic Class/Exam</option>
                      <option value="sports">Athletics/Sports cup</option>
                      <option value="arts">Arts Symphony/Showcase</option>
                      <option value="holiday">Official Holiday break</option>
                    </select>
                  </div>
                  <div>
                    <label className="block mb-1.5">Physical Location</label>
                    <input
                      type="text"
                      id="new-event-location"
                      value={newEvLoc}
                      onChange={(e) => setNewEvLoc(e.target.value)}
                      placeholder="e.g. Amphitheatre Field #3"
                      className="w-full rounded border border-slate-200 py-2 px-3 text-xs font-normal"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-1.5">Brief Description</label>
                  <textarea
                    id="new-event-desc"
                    rows={3}
                    value={newEvDesc}
                    onChange={(e) => setNewEvDesc(e.target.value)}
                    placeholder="General description guidelines..."
                    className="w-full rounded border border-slate-200 py-2 px-3 font-normal text-sm"
                    required
                  />
                </div>

                <button
                  type="submit"
                  id="create-event-btn"
                  className="w-full rounded bg-slate-900 py-2.5 font-bold text-amber-400 hover:bg-slate-800"
                >
                  Publish Calendar Event
                </button>
              </form>
            </div>

            {/* List */}
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-base text-slate-900 border-b pb-1.5">Scheduled Events List ({events.length})</h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {events.map((ev) => (
                  <div key={ev.id} className="rounded-lg border bg-white p-4 flex gap-4 justify-between items-start">
                    <div>
                      <div className="flex items-center space-x-2 text-[10px]">
                        <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-bold uppercase font-mono">
                          {ev.category}
                        </span>
                        <span className="text-slate-500 font-medium font-mono">{ev.date} | {ev.time}</span>
                      </div>
                      <h4 className="font-semibold text-slate-950 text-sm mt-1">{ev.title}</h4>
                      <p className="text-[11px] text-slate-400">{ev.location}</p>
                    </div>

                    <button
                      id={`delete-event-${ev.id}`}
                      onClick={() => onDeleteEvent(ev.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1.5 rounded transition shrink-0"
                      title="Delete Event"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* --------------------------------------------------
            GRID TAB Content 4: contact inquiries lists
           -------------------------------------------------- */}
        {adminTab === 'inquiries' && (
          <div className="space-y-5">
            <h3 className="font-serif font-bold text-lg text-slate-900 border-b pb-2">Registered General Forms Submitted ({inquiries.length})</h3>
            
            {inquiries.length === 0 ? (
              <p className="text-center py-10 text-xs italic text-slate-500">No contact messages logged currently.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {inquiries.map((inq) => (
                  <div key={inq.id} className="rounded-xl border bg-white p-5 space-y-3 shadow-2xs">
                    <div className="flex items-center justify-between border-b pb-2">
                      <div>
                        <h4 className="font-semibold text-slate-950 text-sm">{inq.name}</h4>
                        <span className="text-[10px] font-mono text-slate-550 underline font-medium">{inq.email}</span>
                      </div>
                      <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[9px] font-bold text-amber-900 border uppercase">
                        {inq.role}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-slate-400 block">Date Lodge: {inq.date}</span>
                      <h5 className="font-semibold text-slate-900 text-xs truncate">Subject: {inq.subject}</h5>
                      <p className="text-xs text-slate-600 bg-slate-50/50 p-3 rounded italic font-light leading-relaxed">
                        "{inq.message}"
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    );
  }

  return null;
}
