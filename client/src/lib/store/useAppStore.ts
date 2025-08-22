import { create } from "zustand";

interface AppState {
  selectedClass: string;
  selectedSubject: string;
  selectedDate: string;
  setSelectedClass: (classId: string) => void;
  setSelectedSubject: (subjectId: string) => void;
  setSelectedDate: (date: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  selectedClass: "c9A",
  selectedSubject: "",
  selectedDate: new Date().toISOString().split("T")[0],
  setSelectedClass: (classId) => set({ selectedClass: classId }),
  setSelectedSubject: (subjectId) => set({ selectedSubject: subjectId }),
  setSelectedDate: (date) => set({ selectedDate: date }),
}));
