export interface Announcement {
  id: string;
  title: string;
  content: string;
  category: 'urgent' | 'general' | 'academic';
  date: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: 'academic' | 'sports' | 'arts' | 'holiday';
}

export interface Faculty {
  id: string;
  name: string;
  role: string;
  department: 'Administration' | 'Sciences' | 'Humanities' | 'Mathematics' | 'Arts' | 'Languages';
  email: string;
  image: string;
  bio: string;
}

export interface GradeRecord {
  subject: string;
  grade: string;
  score: number;
  comments: string;
}

export interface AttendanceRecord {
  date: string;
  status: 'Present' | 'Absent' | 'Late' | 'Excused';
}

export interface Student {
  id: string;
  name: string;
  gradeLevel: string;
  studentId: string;
  gpa: number;
  attendanceRate: number;
  grades: { [subject: string]: { grade: string; score: number; comments: string } };
  attendance: AttendanceRecord[];
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  role: string;
  subject: string;
  message: string;
  date: string;
}
