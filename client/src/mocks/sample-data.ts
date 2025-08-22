import type {
  User,
  Class,
  Subject,
  Teacher,
  Student,
  TimetableSlot,
  AttendanceMark,
  Note,
  Assignment,
  Exam,
  ExamResult,
  ReminderRule,
  Quiz,
} from "@/lib/api/types";

export const mockData = {
  users: [
    { id: "u1", name: "Ahmad Ali", role: "student" as const, avatarUrl: null, createdAt: new Date("2023-08-01") },
    { id: "u2", name: "Sir Ahmed", role: "teacher" as const, avatarUrl: null, createdAt: new Date("2020-08-01") },
    { id: "u3", name: "Madam Sara", role: "teacher" as const, avatarUrl: null, createdAt: new Date("2019-08-01") },
    { id: "u4", name: "Principal Hassan", role: "admin" as const, avatarUrl: null, createdAt: new Date("2015-08-01") },
  ] as User[],

  classes: [
    { id: "c9A", name: "9th A", room: "12" },
    { id: "c9B", name: "9th B", room: "13" },
    { id: "c10A", name: "10th A", room: "14" },
    { id: "c10B", name: "10th B", room: "15" },
  ] as Class[],

  subjects: [
    { id: "sPhy", name: "Physics" },
    { id: "sChem", name: "Chemistry" },
    { id: "sMath", name: "Mathematics" },
    { id: "sEng", name: "English" },
    { id: "sBio", name: "Biology" },
    { id: "sUrdu", name: "Urdu" },
    { id: "sIsl", name: "Islamic Studies" },
    { id: "sPak", name: "Pakistan Studies" },
  ] as Subject[],

  teachers: [
    { id: "t1", userId: "u2", subjects: ["sPhy"], classes: ["c9A", "c9B"] },
    { id: "t2", userId: "u3", subjects: ["sChem", "sBio"], classes: ["c9A", "c10A"] },
  ] as Teacher[],

  students: [
    { id: "st1", userId: "u1", rollNo: "09-001", classId: "c9A" },
    { id: "st2", userId: "u5", rollNo: "09-002", classId: "c9A" },
    { id: "st3", userId: "u6", rollNo: "09-003", classId: "c9A" },
  ] as Student[],

  todayTimetable: [
    {
      id: "slot1",
      day: 1, // Monday
      startTime: "08:00",
      endTime: "08:45",
      classId: "c9A",
      subjectId: "sPhy",
      teacherId: "t1",
      room: "12",
    },
    {
      id: "slot2",
      day: 1,
      startTime: "08:50",
      endTime: "09:35",
      classId: "c9A",
      subjectId: "sChem",
      teacherId: "t2",
      room: "14",
    },
    {
      id: "slot3",
      day: 1,
      startTime: "09:40",
      endTime: "10:25",
      classId: "c9A",
      subjectId: "sMath",
      teacherId: "t1",
      room: "12",
    },
    {
      id: "slot4",
      day: 1,
      startTime: "10:30",
      endTime: "11:15",
      classId: "c9A",
      subjectId: "sEng",
      teacherId: "t2",
      room: "14",
    },
  ] as TimetableSlot[],

  attendance: [
    {
      id: "att1",
      date: "2025-08-22",
      classId: "c9A",
      subjectId: "sPhy",
      studentId: "st1",
      status: "present" as const,
    },
    {
      id: "att2",
      date: "2025-08-22",
      classId: "c9A",
      subjectId: "sChem",
      studentId: "st1",
      status: "present" as const,
    },
    {
      id: "att3",
      date: "2025-08-21",
      classId: "c9A",
      subjectId: "sPhy",
      studentId: "st1",
      status: "absent" as const,
    },
  ] as AttendanceMark[],

  notes: [
    {
      id: "n1",
      subjectId: "sPhy",
      title: "Chapter 1: Measurement",
      type: "pdf" as const,
      url: "/mocks/notes/measurement.pdf",
      content: null,
      createdAt: new Date("2025-08-20"),
      teacherId: "t1",
    },
    {
      id: "n2",
      subjectId: "sPhy",
      title: "MCQs – Chapter 1",
      type: "mcq" as const,
      url: null,
      content: JSON.stringify([
        {
          stem: "SI unit of force is?",
          options: ["Joule", "Newton", "Watt", "Pascal"],
          correct: 1,
        },
        {
          stem: "Which instrument measures length?",
          options: ["Thermometer", "Ruler", "Barometer", "Voltmeter"],
          correct: 1,
        },
      ]),
      createdAt: new Date("2025-08-21"),
      teacherId: "t1",
    },
    {
      id: "n3",
      subjectId: "sChem",
      title: "Chemical Bonding Notes",
      type: "text" as const,
      url: null,
      content: "Chemical bonding is the attractive force that holds atoms together in compounds. There are three main types of chemical bonds: ionic bonds, covalent bonds, and metallic bonds.",
      createdAt: new Date("2025-08-19"),
      teacherId: "t2",
    },
  ] as Note[],

  assignments: [
    {
      id: "a1",
      classId: "c9A",
      subjectId: "sChem",
      title: "Balancing Equations",
      description: "Balance the given chemical equations in your notebook. Show all steps clearly.",
      dueDate: "2025-08-25",
      attachments: [],
      createdAt: new Date("2025-08-18"),
    },
    {
      id: "a2",
      classId: "c9A",
      subjectId: "sPhy",
      title: "Measurement Problems",
      description: "Solve the measurement problems from Chapter 1. Use proper units and significant figures.",
      dueDate: "2025-08-28",
      attachments: [],
      createdAt: new Date("2025-08-20"),
    },
  ] as Assignment[],

  exams: [
    {
      id: "e1",
      title: "Mid Term Exam",
      date: "2025-09-15",
      classId: "c9A",
      subjects: ["sPhy", "sChem", "sMath", "sEng"],
    },
    {
      id: "e2",
      title: "Monthly Test - August",
      date: "2025-08-30",
      classId: "c9A",
      subjects: ["sPhy", "sChem"],
    },
  ] as Exam[],

  results: [
    {
      id: "r1",
      examId: "e2",
      studentId: "st1",
      subjectId: "sPhy",
      marksObtained: 18,
      totalMarks: 25,
    },
    {
      id: "r2",
      examId: "e2",
      studentId: "st1",
      subjectId: "sChem",
      marksObtained: 22,
      totalMarks: 25,
    },
  ] as ExamResult[],

  reminders: [
    {
      id: "rem1",
      minutesBefore: 5,
      enabled: true,
      channels: ["push" as const],
    },
  ] as ReminderRule[],

  quizzes: [
    {
      id: "q1",
      title: "Physics Chapter 1 - Measurement",
      subjectId: "sPhy",
      timeLimit: 15,
      questions: [
        {
          id: "q1-1",
          stem: "What is the SI unit of force?",
          options: ["Joule", "Newton", "Watt", "Pascal"],
          correct: 1,
          explanation: "Newton is the SI unit of force, named after Sir Isaac Newton.",
        },
        {
          id: "q1-2",
          stem: "Which instrument is used to measure length?",
          options: ["Thermometer", "Ruler", "Barometer", "Voltmeter"],
          correct: 1,
        },
      ],
      createdAt: new Date("2025-08-20"),
    },
  ] as Quiz[],
};

// Helper functions to get related data
export const getSubjectName = (subjectId: string): string => {
  const subject = mockData.subjects.find(s => s.id === subjectId);
  return subject?.name || "Unknown Subject";
};

export const getClassName = (classId: string): string => {
  const classItem = mockData.classes.find(c => c.id === classId);
  return classItem?.name || "Unknown Class";
};

export const getTeacherName = (teacherId: string): string => {
  const teacher = mockData.teachers.find(t => t.id === teacherId);
  if (!teacher) return "Unknown Teacher";
  
  const user = mockData.users.find(u => u.id === teacher.userId);
  return user?.name || "Unknown Teacher";
};

export const getStudentName = (studentId: string): string => {
  const student = mockData.students.find(s => s.id === studentId);
  if (!student) return "Unknown Student";
  
  const user = mockData.users.find(u => u.id === student.userId);
  return user?.name || "Unknown Student";
};

// Dashboard summary data
export const getDashboardSummary = () => {
  return {
    todayClasses: mockData.todayTimetable.length,
    attendanceRate: 94, // Calculated percentage
    pendingTasks: mockData.assignments.length,
    upcomingExams: mockData.exams.filter(e => new Date(e.date) > new Date()).length,
  };
};
