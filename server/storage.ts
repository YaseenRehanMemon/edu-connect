import { 
  type User, type InsertUser,
  type Class, type InsertClass,
  type Subject, type InsertSubject,
  type Teacher, type InsertTeacher,
  type Student, type InsertStudent,
  type TimetableSlot, type InsertTimetableSlot,
  type AttendanceMark, type InsertAttendanceMark,
  type Note, type InsertNote,
  type Assignment, type InsertAssignment,
  type Exam, type InsertExam,
  type ExamResult, type InsertExamResult,
  type ReminderRule, type InsertReminderRule,
  type Quiz, type InsertQuiz
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Class operations
  getClasses(): Promise<Class[]>;
  getClass(id: string): Promise<Class | undefined>;
  
  // Subject operations
  getSubjects(): Promise<Subject[]>;
  
  // Teacher operations
  getTeachers(): Promise<Teacher[]>;
  getTeacher(id: string): Promise<Teacher | undefined>;
  
  // Student operations
  getStudents(): Promise<Student[]>;
  getStudentsByClass(classId: string): Promise<Student[]>;
  
  // Timetable operations
  getTimetableSlots(): Promise<TimetableSlot[]>;
  getTimetableByClass(classId: string, day?: number): Promise<TimetableSlot[]>;
  createTimetableSlot(slot: InsertTimetableSlot): Promise<TimetableSlot>;
  
  // Attendance operations
  getAttendanceMarks(): Promise<AttendanceMark[]>;
  getAttendanceByStudent(studentId: string): Promise<AttendanceMark[]>;
  markAttendance(marks: InsertAttendanceMark[]): Promise<AttendanceMark[]>;
  
  // Note operations
  getNotes(): Promise<Note[]>;
  getNotesBySubject(subjectId: string): Promise<Note[]>;
  createNote(note: InsertNote): Promise<Note>;
  
  // Assignment operations
  getAssignments(): Promise<Assignment[]>;
  getAssignmentsByClass(classId: string): Promise<Assignment[]>;
  createAssignment(assignment: InsertAssignment): Promise<Assignment>;
  
  // Exam operations
  getExams(): Promise<Exam[]>;
  getExamResults(): Promise<ExamResult[]>;
  createExam(exam: InsertExam): Promise<Exam>;
  
  // Reminder operations
  getReminderRules(): Promise<ReminderRule[]>;
  
  // Quiz operations
  getQuizzes(): Promise<Quiz[]>;
  createQuiz(quiz: InsertQuiz): Promise<Quiz>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private classes: Map<string, Class> = new Map();
  private subjects: Map<string, Subject> = new Map();
  private teachers: Map<string, Teacher> = new Map();
  private students: Map<string, Student> = new Map();
  private timetableSlots: Map<string, TimetableSlot> = new Map();
  private attendanceMarks: Map<string, AttendanceMark> = new Map();
  private notes: Map<string, Note> = new Map();
  private assignments: Map<string, Assignment> = new Map();
  private exams: Map<string, Exam> = new Map();
  private examResults: Map<string, ExamResult> = new Map();
  private reminderRules: Map<string, ReminderRule> = new Map();
  private quizzes: Map<string, Quiz> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Seed sample data
    const user1: User = { id: "u1", name: "Ahmad Ali", role: "student", avatarUrl: null, createdAt: new Date() };
    const user2: User = { id: "u2", name: "Sir Ahmed", role: "teacher", avatarUrl: null, createdAt: new Date() };
    const user3: User = { id: "u3", name: "Madam Sara", role: "teacher", avatarUrl: null, createdAt: new Date() };
    
    this.users.set("u1", user1);
    this.users.set("u2", user2);
    this.users.set("u3", user3);

    const class1: Class = { id: "c9A", name: "9th A", room: "12" };
    this.classes.set("c9A", class1);

    const subject1: Subject = { id: "sPhy", name: "Physics" };
    const subject2: Subject = { id: "sChem", name: "Chemistry" };
    this.subjects.set("sPhy", subject1);
    this.subjects.set("sChem", subject2);

    const teacher1: Teacher = { id: "t1", userId: "u2", subjects: ["sPhy"], classes: ["c9A"] };
    const teacher2: Teacher = { id: "t2", userId: "u3", subjects: ["sChem"], classes: ["c9A"] };
    this.teachers.set("t1", teacher1);
    this.teachers.set("t2", teacher2);

    const student1: Student = { id: "st1", userId: "u1", rollNo: "09-001", classId: "c9A" };
    this.students.set("st1", student1);

    // Timetable
    const slot1: TimetableSlot = {
      id: "slot1", day: 1, startTime: "08:00", endTime: "08:45",
      classId: "c9A", subjectId: "sPhy", teacherId: "t1", room: "12"
    };
    const slot2: TimetableSlot = {
      id: "slot2", day: 1, startTime: "08:50", endTime: "09:35",
      classId: "c9A", subjectId: "sChem", teacherId: "t2", room: "14"
    };
    this.timetableSlots.set("slot1", slot1);
    this.timetableSlots.set("slot2", slot2);

    // Notes
    const note1: Note = {
      id: "n1", subjectId: "sPhy", title: "Chapter 1: Measurement",
      type: "pdf", url: "/mocks/notes/measurement.pdf", content: null,
      createdAt: new Date("2025-08-20"), teacherId: "t1"
    };
    this.notes.set("n1", note1);

    // Assignment
    const assignment1: Assignment = {
      id: "a1", classId: "c9A", subjectId: "sChem",
      title: "Balancing Equations", description: "Balance the given chemical equations in notebook.",
      dueDate: "2025-08-25", attachments: [], createdAt: new Date()
    };
    this.assignments.set("a1", assignment1);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      createdAt: new Date(),
      avatarUrl: insertUser.avatarUrl ?? null
    };
    this.users.set(id, user);
    return user;
  }

  async getClasses(): Promise<Class[]> {
    return Array.from(this.classes.values());
  }

  async getClass(id: string): Promise<Class | undefined> {
    return this.classes.get(id);
  }

  async getSubjects(): Promise<Subject[]> {
    return Array.from(this.subjects.values());
  }

  async getTeachers(): Promise<Teacher[]> {
    return Array.from(this.teachers.values());
  }

  async getTeacher(id: string): Promise<Teacher | undefined> {
    return this.teachers.get(id);
  }

  async getStudents(): Promise<Student[]> {
    return Array.from(this.students.values());
  }

  async getStudentsByClass(classId: string): Promise<Student[]> {
    return Array.from(this.students.values()).filter(s => s.classId === classId);
  }

  async getTimetableSlots(): Promise<TimetableSlot[]> {
    return Array.from(this.timetableSlots.values());
  }

  async getTimetableByClass(classId: string, day?: number): Promise<TimetableSlot[]> {
    return Array.from(this.timetableSlots.values())
      .filter(slot => slot.classId === classId && (day === undefined || slot.day === day));
  }

  async createTimetableSlot(insertSlot: InsertTimetableSlot): Promise<TimetableSlot> {
    const id = randomUUID();
    const slot: TimetableSlot = { 
      ...insertSlot, 
      id,
      room: insertSlot.room ?? null
    };
    this.timetableSlots.set(id, slot);
    return slot;
  }

  async getAttendanceMarks(): Promise<AttendanceMark[]> {
    return Array.from(this.attendanceMarks.values());
  }

  async getAttendanceByStudent(studentId: string): Promise<AttendanceMark[]> {
    return Array.from(this.attendanceMarks.values()).filter(a => a.studentId === studentId);
  }

  async markAttendance(insertMarks: InsertAttendanceMark[]): Promise<AttendanceMark[]> {
    const marks: AttendanceMark[] = [];
    for (const insertMark of insertMarks) {
      const id = randomUUID();
      const mark: AttendanceMark = { ...insertMark, id };
      this.attendanceMarks.set(id, mark);
      marks.push(mark);
    }
    return marks;
  }

  async getNotes(): Promise<Note[]> {
    return Array.from(this.notes.values());
  }

  async getNotesBySubject(subjectId: string): Promise<Note[]> {
    return Array.from(this.notes.values()).filter(n => n.subjectId === subjectId);
  }

  async createNote(insertNote: InsertNote): Promise<Note> {
    const id = randomUUID();
    const note: Note = { 
      ...insertNote, 
      id, 
      createdAt: new Date(),
      content: insertNote.content ?? null,
      url: insertNote.url ?? null
    };
    this.notes.set(id, note);
    return note;
  }

  async getAssignments(): Promise<Assignment[]> {
    return Array.from(this.assignments.values());
  }

  async getAssignmentsByClass(classId: string): Promise<Assignment[]> {
    return Array.from(this.assignments.values()).filter(a => a.classId === classId);
  }

  async createAssignment(insertAssignment: InsertAssignment): Promise<Assignment> {
    const id = randomUUID();
    const assignment: Assignment = { 
      ...insertAssignment, 
      id, 
      createdAt: new Date(),
      description: insertAssignment.description ?? null,
      attachments: insertAssignment.attachments ?? null
    };
    this.assignments.set(id, assignment);
    return assignment;
  }

  async getExams(): Promise<Exam[]> {
    return Array.from(this.exams.values());
  }

  async getExamResults(): Promise<ExamResult[]> {
    return Array.from(this.examResults.values());
  }

  async createExam(insertExam: InsertExam): Promise<Exam> {
    const id = randomUUID();
    const exam: Exam = { 
      ...insertExam, 
      id,
      subjects: insertExam.subjects ?? []
    };
    this.exams.set(id, exam);
    return exam;
  }

  async getReminderRules(): Promise<ReminderRule[]> {
    return Array.from(this.reminderRules.values());
  }

  async getQuizzes(): Promise<Quiz[]> {
    return Array.from(this.quizzes.values());
  }

  async createQuiz(insertQuiz: InsertQuiz): Promise<Quiz> {
    const id = randomUUID();
    const quiz: Quiz = { ...insertQuiz, id, createdAt: new Date() };
    this.quizzes.set(id, quiz);
    return quiz;
  }
}

export const storage = new MemStorage();
