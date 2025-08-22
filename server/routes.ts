import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Dashboard API
  app.get("/api/dashboard", async (req, res) => {
    try {
      const classes = await storage.getClasses();
      const subjects = await storage.getSubjects();
      const teachers = await storage.getTeachers();
      const students = await storage.getStudents();
      const todayTimetable = await storage.getTimetableByClass("c9A", 1); // Monday
      const recentNotes = await storage.getNotes();
      const assignments = await storage.getAssignments();
      const exams = await storage.getExams();

      res.json({
        classes,
        subjects,
        teachers,
        students,
        todayTimetable,
        recentNotes: recentNotes.slice(0, 3),
        upcomingAssignments: assignments.slice(0, 3),
        upcomingExams: exams.slice(0, 3)
      });
    } catch (error) {
      console.error("Dashboard API error:", error);
      res.status(500).json({ message: "Failed to fetch dashboard data" });
    }
  });

  // Timetable API
  app.get("/api/timetable", async (req, res) => {
    try {
      const { classId, day } = req.query;
      const slots = await storage.getTimetableByClass(
        classId as string || "c9A", 
        day ? parseInt(day as string) : undefined
      );
      res.json(slots);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch timetable" });
    }
  });

  app.post("/api/timetable", async (req, res) => {
    try {
      const slot = await storage.createTimetableSlot(req.body);
      res.json(slot);
    } catch (error) {
      res.status(500).json({ message: "Failed to create timetable slot" });
    }
  });

  // Attendance API
  app.get("/api/attendance", async (req, res) => {
    try {
      const { studentId, classId } = req.query;
      if (studentId) {
        const marks = await storage.getAttendanceByStudent(studentId as string);
        res.json(marks);
      } else {
        const marks = await storage.getAttendanceMarks();
        res.json(marks);
      }
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch attendance" });
    }
  });

  app.post("/api/attendance", async (req, res) => {
    try {
      const marks = await storage.markAttendance(req.body);
      res.json(marks);
    } catch (error) {
      res.status(500).json({ message: "Failed to mark attendance" });
    }
  });

  // Notes API
  app.get("/api/notes", async (req, res) => {
    try {
      const { subjectId } = req.query;
      const notes = subjectId 
        ? await storage.getNotesBySubject(subjectId as string)
        : await storage.getNotes();
      res.json(notes);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch notes" });
    }
  });

  app.post("/api/notes", async (req, res) => {
    try {
      const note = await storage.createNote(req.body);
      res.json(note);
    } catch (error) {
      res.status(500).json({ message: "Failed to create note" });
    }
  });

  // Assignments API
  app.get("/api/assignments", async (req, res) => {
    try {
      const { classId } = req.query;
      const assignments = classId 
        ? await storage.getAssignmentsByClass(classId as string)
        : await storage.getAssignments();
      res.json(assignments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch assignments" });
    }
  });

  app.post("/api/assignments", async (req, res) => {
    try {
      const assignment = await storage.createAssignment(req.body);
      res.json(assignment);
    } catch (error) {
      res.status(500).json({ message: "Failed to create assignment" });
    }
  });

  // Exams API
  app.get("/api/exams", async (req, res) => {
    try {
      const exams = await storage.getExams();
      res.json(exams);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch exams" });
    }
  });

  app.get("/api/exam-results", async (req, res) => {
    try {
      const results = await storage.getExamResults();
      res.json(results);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch exam results" });
    }
  });

  // Reference data APIs
  app.get("/api/classes", async (req, res) => {
    try {
      const classes = await storage.getClasses();
      res.json(classes);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch classes" });
    }
  });

  app.get("/api/subjects", async (req, res) => {
    try {
      const subjects = await storage.getSubjects();
      res.json(subjects);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch subjects" });
    }
  });

  app.get("/api/teachers", async (req, res) => {
    try {
      const teachers = await storage.getTeachers();
      res.json(teachers);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch teachers" });
    }
  });

  app.get("/api/students", async (req, res) => {
    try {
      const { classId } = req.query;
      const students = classId 
        ? await storage.getStudentsByClass(classId as string)
        : await storage.getStudents();
      res.json(students);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch students" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
