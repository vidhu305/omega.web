import { Announcement, CalendarEvent, Faculty, Student, ContactInquiry } from '../types';

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: '1',
    title: 'Severe Weather Warning: Late Start Tomorrow',
    content: 'Due to severe weather conditions predicted overnight, classes tomorrow will begin at 10:00 AM instead of the usual 8:00 AM. School buses will run on a 2-hour delay. Safety of our students is our top priority.',
    category: 'urgent',
    date: '2026-06-02'
  },
  {
    id: '2',
    title: 'Annual Science and Technology Fair 2026',
    content: 'Registration for the annual Omega International Space & Technology Showcase is now open. All students from Grade 7-12 are eligible to submit projects representing innovation in environmental, mechanical, or virtual sciences.',
    category: 'academic',
    date: '2026-05-28'
  },
  {
    id: '3',
    title: 'Middle School Parent-Teacher Conferences',
    content: 'Conferences will be scheduled online starting from next Monday. Please log in to your parent portal to select convenient time slots to meet with core subject faculty members.',
    category: 'general',
    date: '2026-05-25'
  }
];

export const INITIAL_EVENTS: CalendarEvent[] = [
  {
    id: 'e1',
    title: 'Final Term Examinations',
    description: 'General high-school level subject evaluations for grade-wide student progress trackers.',
    date: '2026-06-15',
    time: '08:30 AM - 12:30 PM',
    location: 'Main Exhibition Hall',
    category: 'academic'
  },
  {
    id: 'e2',
    title: 'Varsity Soccer Championship Finals',
    description: 'Omega Jaguars take on Springfield Crest College in the county cup championship.',
    date: '2026-06-10',
    time: '04:00 PM - 06:30 PM',
    location: 'Omega Sports Arena',
    category: 'sports'
  },
  {
    id: 'e3',
    title: 'Spring Symphony Concert',
    description: 'An evening of classical and contemporary musical works performed by our elite symphonic orchestra.',
    date: '2026-06-08',
    time: '07:00 PM - 09:00 PM',
    location: 'Performing Arts Auditorium',
    category: 'arts'
  },
  {
    id: 'e4',
    title: 'Summer Vacation Break Starts',
    description: 'School closes for summer break. Academic staff administrative duties conclude on June 29.',
    date: '2026-06-26',
    time: 'All Day',
    location: 'Campus-wide',
    category: 'holiday'
  }
];

export const INITIAL_FACULTY: Faculty[] = [
  {
    id: 'f1',
    name: 'Dr. Helen Vance',
    role: 'Principal & Academic Director',
    department: 'Administration',
    email: 'h.vance@omega.edu',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200',
    bio: 'With over 20 years in international education management, Dr. Vance oversees Omega\'s commitment to advanced curricula and cultural diversity.'
  },
  {
    id: 'f2',
    name: 'Prof. Marcus Brody',
    role: 'Head of Mathematics Department',
    department: 'Mathematics',
    email: 'm.brody@omega.edu',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200',
    bio: 'Marcus Brody specializes in stochastic systems and multi-variable calculus, preparing students with rigorous problem-solving skills.'
  },
  {
    id: 'f3',
    name: 'Sarah Jenkins, MSc',
    role: 'Senior Biology Specialist',
    department: 'Sciences',
    email: 's.jenkins@omega.edu',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200',
    bio: 'Sarah leads ecological field trips and molecular genetics laboratories, encouraging hands-on bio-technological research.'
  },
  {
    id: 'f4',
    name: 'Robert Tanaka, PhD',
    role: 'World History Lecturer',
    department: 'Humanities',
    email: 'r.tanaka@omega.edu',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200',
    bio: 'Specializing in maritime trade routes and modern European history, Dr. Tanaka aims to bring historical narratives alive in discussions.'
  },
  {
    id: 'f5',
    name: 'Elena Rostova',
    role: 'Fine Arts Coordinator',
    department: 'Arts',
    email: 'e.rostova@omega.edu',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200',
    bio: 'Elena fosters experimental paint mediums and graphic design. Her pupils consistently exhibit at the annual Regional Youth Art Center.'
  },
  {
    id: 'f6',
    name: 'Jean-Pierre Laurent',
    role: 'Senior Romance Languages Teacher',
    department: 'Languages',
    email: 'jp.laurent@omega.edu',
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=200&h=200',
    bio: 'A native French speaker, M. Laurent guides AP French Language and Literature with a heavy cultural appreciation.'
  }
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 's1',
    name: 'Alexander Sterling',
    gradeLevel: 'Grade 11-A',
    studentId: 'OM-2026-2041',
    gpa: 3.84,
    attendanceRate: 96,
    grades: {
      'Mathematics': { grade: 'A', score: 94, comments: 'Exhibits robust logical deduction.' },
      'Sciences': { grade: 'A', score: 95, comments: 'Excellent laboratory report formulations.' },
      'Humanities': { grade: 'B+', score: 88, comments: 'Attentive and writes descriptive compositions.' },
      'Languages': { grade: 'A-', score: 91, comments: 'Consistent oral pronunciation skills.' },
      'Arts': { grade: 'A', score: 96, comments: 'Extremely creative mixed-media expressions.' }
    },
    attendance: [
      { date: '2026-06-02', status: 'Present' },
      { date: '2026-06-01', status: 'Present' },
      { date: '2026-05-29', status: 'Present' },
      { date: '2026-05-28', status: 'Late' },
      { date: '2026-05-27', status: 'Present' },
      { date: '2026-05-26', status: 'Present' },
      { date: '2026-05-25', status: 'Absent' },
      { date: '2026-05-22', status: 'Present' }
    ]
  },
  {
    id: 's2',
    name: 'Chloe Montgomery',
    gradeLevel: 'Grade 10-B',
    studentId: 'OM-2026-3022',
    gpa: 3.92,
    attendanceRate: 98,
    grades: {
      'Mathematics': { grade: 'A', score: 98, comments: 'Mathematical Olympiad qualifier. Pristine assessments.' },
      'Sciences': { grade: 'A', score: 97, comments: 'Creative analytical theories on biome mechanics.' },
      'Humanities': { grade: 'A-', score: 90, comments: 'Good grasp of historical timeline causality.' },
      'Languages': { grade: 'A', score: 95, comments: 'Perfect score on grammar analysis.' },
      'Arts': { grade: 'B', score: 82, comments: 'Needs slightly more patience in watercolor work.' }
    },
    attendance: [
      { date: '2026-06-02', status: 'Present' },
      { date: '2026-06-01', status: 'Present' },
      { date: '2026-05-29', status: 'Present' },
      { date: '2026-05-28', status: 'Present' },
      { date: '2026-05-27', status: 'Present' },
      { date: '2026-05-26', status: 'Present' },
      { date: '2026-05-25', status: 'Present' },
      { date: '2026-05-22', status: 'Excused' }
    ]
  },
  {
    id: 's3',
    name: 'Marcus Vance Jr.',
    gradeLevel: 'Grade 12-C',
    studentId: 'OM-2026-1104',
    gpa: 3.12,
    attendanceRate: 88,
    grades: {
      'Mathematics': { grade: 'C+', score: 78, comments: 'Has difficulty under tight exam schedules.' },
      'Sciences': { grade: 'B', score: 84, comments: 'Strong lab-partner collaboration, fine designs.' },
      'Humanities': { grade: 'A-', score: 91, comments: 'Shows profound interest in global politics.' },
      'Languages': { grade: 'C', score: 72, comments: 'Regular vocabulary reviews are required.' },
      'Arts': { grade: 'A', score: 93, comments: 'Outstanding cinematic/photography submissions.' }
    },
    attendance: [
      { date: '2026-06-02', status: 'Late' },
      { date: '2026-06-01', status: 'Present' },
      { date: '2026-05-29', status: 'Absent' },
      { date: '2026-05-28', status: 'Present' },
      { date: '2026-05-27', status: 'Present' },
      { date: '2026-05-26', status: 'Absent' },
      { date: '2026-05-25', status: 'Late' },
      { date: '2026-05-22', status: 'Present' }
    ]
  }
];

export const INITIAL_INQUIRIES: ContactInquiry[] = [
  {
    id: 'inq1',
    name: 'Emily Watson',
    email: 'emily.watson@gmail.com',
    role: 'Parent',
    subject: 'Admissions Inquiry Fall 2026',
    message: 'Hello, I would like to inquire about the physical tour dates for incoming Grade 9 students for the upcoming Fall session. Is there an information brochure containing fee structures?',
    date: '2026-06-02'
  },
  {
    id: 'inq2',
    name: 'Michael Carson',
    email: 'm.carson@techventures.co',
    role: 'Community Partner',
    subject: 'Guest Lecture in Robotics',
    message: 'Greetings, I represent TechVentures and would love to volunteer for a guest coding or robotics session for Grade 11-12 computer science cohorts. Please direct me to the correct department.',
    date: '2026-06-01'
  }
];
