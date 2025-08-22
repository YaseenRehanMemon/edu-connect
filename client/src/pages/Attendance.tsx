import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AppShell } from "@/components/app-shell/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { useRole } from "@/lib/hooks/useRole";
import { useToast } from "@/hooks/use-toast";
import { UserCheck, Calendar, Users } from "lucide-react";

export default function Attendance() {
  const { role, isTeacher, isStudent } = useRole();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [attendanceMarks, setAttendanceMarks] = useState<Record<string, "present" | "absent" | "late">>({});

  const { data: students } = useQuery({
    queryKey: ["/api/students", "c9A"],
    queryFn: () => fetch("/api/students?classId=c9A").then(r => r.json()),
    enabled: isTeacher,
  });

  const markAttendanceMutation = useMutation({
    mutationFn: (marks: any[]) => api.markAttendance(marks),
    onSuccess: () => {
      toast({
        title: "Attendance Marked",
        description: "Attendance has been saved successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/attendance"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to mark attendance. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleAttendanceChange = (studentId: string, status: "present" | "absent" | "late") => {
    setAttendanceMarks(prev => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const handleSaveAttendance = () => {
    const marks = Object.entries(attendanceMarks).map(([studentId, status]) => ({
      date: selectedDate,
      classId: "c9A",
      subjectId: "sPhy", // Mock subject
      studentId,
      status,
    }));

    markAttendanceMutation.mutate(marks);
  };

  const handleBulkAction = (action: "all-present" | "all-absent" | "clear") => {
    if (!students) return;

    const newMarks: Record<string, "present" | "absent" | "late"> = {};
    students.forEach((student: any) => {
      if (action === "all-present") {
        newMarks[student.id] = "present";
      } else if (action === "all-absent") {
        newMarks[student.id] = "absent";
      }
      // For "clear", we don't set anything, leaving it empty
    });
    
    setAttendanceMarks(action === "clear" ? {} : newMarks);
    toast({
      title: "Bulk Action Applied",
      description: `${action === "clear" ? "Cleared all marks" : `Marked all students as ${action.split("-")[1]}`}`,
    });
  };

  if (isStudent) {
    return (
      <AppShell title="My Attendance" subtitle="View your attendance history">
        <div className="space-y-6">
          {/* Attendance Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <UserCheck className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-semibold">Present</h3>
                </div>
                <p className="text-2xl font-bold text-emerald-600" data-testid="text-present-count">18</p>
                <p className="text-sm text-muted-foreground">Days</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <UserCheck className="w-5 h-5 text-red-600" />
                  <h3 className="font-semibold">Absent</h3>
                </div>
                <p className="text-2xl font-bold text-red-600" data-testid="text-absent-count">1</p>
                <p className="text-sm text-muted-foreground">Days</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <UserCheck className="w-5 h-5 text-yellow-600" />
                  <h3 className="font-semibold">Late</h3>
                </div>
                <p className="text-2xl font-bold text-yellow-600" data-testid="text-late-count">0</p>
                <p className="text-sm text-muted-foreground">Days</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <UserCheck className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold">Percentage</h3>
                </div>
                <p className="text-2xl font-bold text-primary" data-testid="text-attendance-percentage">94%</p>
                <p className="text-sm text-muted-foreground">Overall</p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Attendance */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Attendance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {/* Mock attendance data */}
                {[
                  { date: "2025-08-22", subject: "Physics", status: "present" },
                  { date: "2025-08-21", subject: "Chemistry", status: "present" },
                  { date: "2025-08-20", subject: "Physics", status: "absent" },
                ].map((record, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-muted rounded-lg"
                    data-testid={`attendance-record-${index}`}
                  >
                    <div className="flex items-center gap-3">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{record.date}</p>
                        <p className="text-sm text-muted-foreground">{record.subject}</p>
                      </div>
                    </div>
                    <Badge
                      variant={
                        record.status === "present"
                          ? "default"
                          : record.status === "absent"
                          ? "destructive"
                          : "secondary"
                      }
                    >
                      {record.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Mark Attendance" subtitle="Mark student attendance for today">
      <div className="space-y-6">
        {/* Controls */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div>
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-auto"
                    data-testid="input-attendance-date"
                  />
                </div>
                <div>
                  <Label>Class: 9th A</Label>
                  <p className="text-sm text-muted-foreground">Physics Period</p>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleBulkAction("all-present")}
                  data-testid="button-mark-all-present"
                >
                  Mark All Present
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleBulkAction("clear")}
                  data-testid="button-clear-all"
                >
                  Clear All
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Attendance Grid */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Student Attendance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Mock students data */}
              {[
                { id: "st1", rollNo: "09-001", name: "Ahmad Ali" },
                { id: "st2", rollNo: "09-002", name: "Sara Khan" },
                { id: "st3", rollNo: "09-003", name: "Hassan Ahmed" },
              ].map((student) => (
                <div
                  key={student.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                  data-testid={`student-attendance-${student.id}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium">{student.rollNo.slice(-2)}</span>
                    </div>
                    <div>
                      <p className="font-medium">{student.name}</p>
                      <p className="text-sm text-muted-foreground">Roll No: {student.rollNo}</p>
                    </div>
                  </div>
                  
                  <RadioGroup
                    value={attendanceMarks[student.id] || ""}
                    onValueChange={(value) => handleAttendanceChange(student.id, value as any)}
                    className="flex gap-6"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="present" id={`${student.id}-present`} />
                      <Label htmlFor={`${student.id}-present`} className="text-emerald-600">Present</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="absent" id={`${student.id}-absent`} />
                      <Label htmlFor={`${student.id}-absent`} className="text-red-600">Absent</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="late" id={`${student.id}-late`} />
                      <Label htmlFor={`${student.id}-late`} className="text-yellow-600">Late</Label>
                    </div>
                  </RadioGroup>
                </div>
              ))}
            </div>
            
            {/* Save Button */}
            <div className="flex justify-end mt-6 pt-6 border-t">
              <Button
                onClick={handleSaveAttendance}
                disabled={markAttendanceMutation.isPending || Object.keys(attendanceMarks).length === 0}
                data-testid="button-save-attendance"
              >
                {markAttendanceMutation.isPending ? "Saving..." : "Save Attendance"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
