import { http } from "./client";
import type { DashboardData, TimetableSlot, AttendanceMark, Note, Assignment } from "./types";

const useMock = process.env.NODE_ENV === "development";

export const api = {
  async getDashboard(): Promise<DashboardData> {
    if (useMock) {
      const { api: mockApi } = await import("./adapters/mock");
      return mockApi.getDashboard();
    }
    const response = await http.get("/dashboard");
    return response.data;
  },

  async getTimetable(classId: string, day?: number): Promise<TimetableSlot[]> {
    if (useMock) {
      const { api: mockApi } = await import("./adapters/mock");
      return mockApi.getTimetable(classId, day);
    }
    const response = await http.get("/timetable", { params: { classId, day } });
    return response.data;
  },

  async markAttendance(marks: any[]): Promise<AttendanceMark[]> {
    if (useMock) {
      const { api: mockApi } = await import("./adapters/mock");
      return mockApi.markAttendance(marks);
    }
    const response = await http.post("/attendance", marks);
    return response.data;
  },

  async getNotes(subjectId?: string): Promise<Note[]> {
    if (useMock) {
      const { api: mockApi } = await import("./adapters/mock");
      return mockApi.getNotes(subjectId);
    }
    const response = await http.get("/notes", { params: { subjectId } });
    return response.data;
  },

  async createNote(note: any): Promise<Note> {
    if (useMock) {
      const { api: mockApi } = await import("./adapters/mock");
      return mockApi.createNote(note);
    }
    const response = await http.post("/notes", note);
    return response.data;
  },

  async getAssignments(classId?: string): Promise<Assignment[]> {
    if (useMock) {
      const { api: mockApi } = await import("./adapters/mock");
      return mockApi.getAssignments(classId);
    }
    const response = await http.get("/assignments", { params: { classId } });
    return response.data;
  },

  async createAssignment(assignment: any): Promise<Assignment> {
    if (useMock) {
      const { api: mockApi } = await import("./adapters/mock");
      return mockApi.createAssignment(assignment);
    }
    const response = await http.post("/assignments", assignment);
    return response.data;
  }
};
