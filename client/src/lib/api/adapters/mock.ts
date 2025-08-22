import type { 
  DashboardData, 
  TimetableSlot, 
  AttendanceMark, 
  Note, 
  Assignment,
  Class,
  Subject,
  Teacher,
  Student 
} from "../types";

export const api = {
  async getDashboard(): Promise<DashboardData> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      classes: [{ id: "c9A", name: "9th A", room: "12" }],
      subjects: [
        { id: "sPhy", name: "Physics" },
        { id: "sChem", name: "Chemistry" }
      ],
      teachers: [
        { id: "t1", userId: "u2", subjects: ["sPhy"], classes: ["c9A"] },
        { id: "t2", userId: "u3", subjects: ["sChem"], classes: ["c9A"] }
      ],
      students: [
        { id: "st1", userId: "u1", rollNo: "09-001", classId: "c9A" }
      ],
      todayTimetable: [
        {
          id: "slot1", day: 1, startTime: "08:00", endTime: "08:45",
          classId: "c9A", subjectId: "sPhy", teacherId: "t1", room: "12"
        },
        {
          id: "slot2", day: 1, startTime: "08:50", endTime: "09:35",
          classId: "c9A", subjectId: "sChem", teacherId: "t2", room: "14"
        }
      ],
      recentNotes: [
        {
          id: "n1", subjectId: "sPhy", title: "Chapter 1: Measurement",
          type: "pdf", url: "/mocks/notes/measurement.pdf", content: null,
          createdAt: new Date("2025-08-20"), teacherId: "t1"
        }
      ],
      upcomingAssignments: [
        {
          id: "a1", classId: "c9A", subjectId: "sChem",
          title: "Balancing Equations", description: "Balance the given chemical equations in notebook.",
          dueDate: "2025-08-25", attachments: [], createdAt: new Date()
        }
      ],
      upcomingExams: [
        {
          id: "e1", title: "Mid Term Exam", date: "2025-09-15",
          classId: "c9A", subjects: ["sPhy", "sChem"]
        }
      ]
    };
  },

  async getTimetable(classId: string, day?: number): Promise<TimetableSlot[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
      {
        id: "slot1", day: 1, startTime: "08:00", endTime: "08:45",
        classId: "c9A", subjectId: "sPhy", teacherId: "t1", room: "12"
      },
      {
        id: "slot2", day: 1, startTime: "08:50", endTime: "09:35",
        classId: "c9A", subjectId: "sChem", teacherId: "t2", room: "14"
      }
    ];
  },

  async markAttendance(marks: any[]): Promise<AttendanceMark[]> {
    await new Promise(resolve => setTimeout(resolve, 800));
    return marks.map((mark, index) => ({
      ...mark,
      id: `att${index + 1}`
    }));
  },

  async getNotes(subjectId?: string): Promise<Note[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
      {
        id: "n1", subjectId: "sPhy", title: "Chapter 1: Measurement",
        type: "pdf", url: "/mocks/notes/measurement.pdf", content: null,
        createdAt: new Date("2025-08-20"), teacherId: "t1"
      }
    ];
  },

  async createNote(note: any): Promise<Note> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      ...note,
      id: `n${Date.now()}`,
      createdAt: new Date()
    };
  },

  async getAssignments(classId?: string): Promise<Assignment[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
      {
        id: "a1", classId: "c9A", subjectId: "sChem",
        title: "Balancing Equations", description: "Balance the given chemical equations in notebook.",
        dueDate: "2025-08-25", attachments: [], createdAt: new Date()
      }
    ];
  },

  async createAssignment(assignment: any): Promise<Assignment> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      ...assignment,
      id: `a${Date.now()}`,
      createdAt: new Date()
    };
  }
};
