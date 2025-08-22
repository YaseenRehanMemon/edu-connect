export type ID = string;
export type Role = "admin" | "teacher" | "student";

export interface User {
  id: ID;
  name: string;
  role: Role;
  avatarUrl?: string | null;
  createdAt: Date;
}

export interface Class {
  id: ID;
  name: string;
  room?: string | null;
}

export interface Subject {
  id: ID;
  name: string;
}

export interface Teacher {
  id: ID;
  userId: ID;
  subjects: ID[];
  classes: ID[];
}

export interface Student {
  id: ID;
  userId: ID;
  rollNo: string;
  classId: ID;
}

export interface TimetableSlot {
  id: ID;
  day: number;
  startTime: string;
  endTime: string;
  classId: ID;
  subjectId: ID;
  teacherId: ID;
  room?: string | null;
}

export interface AttendanceMark {
  id: ID;
  date: string;
  classId: ID;
  subjectId: ID;
  studentId: ID;
  status: "present" | "absent" | "late";
}

export interface Note {
  id: ID;
  subjectId: ID;
  title: string;
  type: "image" | "pdf" | "text" | "mcq";
  url?: string | null;
  content?: string | null;
  createdAt: Date;
  teacherId: ID;
}

export interface Assignment {
  id: ID;
  classId: ID;
  subjectId: ID;
  title: string;
  description?: string | null;
  dueDate: string;
  attachments?: string[];
  createdAt: Date;
}

export interface Exam {
  id: ID;
  title: string;
  date: string;
  classId: ID;
  subjects: ID[];
}

export interface ExamResult {
  id: ID;
  examId: ID;
  studentId: ID;
  subjectId: ID;
  marksObtained: number;
  totalMarks: number;
}

export interface ReminderRule {
  id: ID;
  minutesBefore: number;
  enabled: boolean;
  channels: ("push" | "sms" | "call")[];
}

export interface Quiz {
  id: ID;
  title: string;
  subjectId: ID;
  timeLimit: number;
  questions: any;
  createdAt: Date;
}

export interface DashboardData {
  classes: Class[];
  subjects: Subject[];
  teachers: Teacher[];
  students: Student[];
  todayTimetable: TimetableSlot[];
  recentNotes: Note[];
  upcomingAssignments: Assignment[];
  upcomingExams: Exam[];
}
