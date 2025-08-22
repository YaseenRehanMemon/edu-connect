import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/app-shell/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { AttendanceChart } from "@/components/charts/AttendanceChart";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import {
  CalendarDays,
  UserCheck,
  ClipboardList,
  UserPlus,
  Upload,
  PlusCircle,
  BarChart,
  FileText,
  ExternalLink,
  HelpCircle,
} from "lucide-react";

export default function Dashboard() {
  const { toast } = useToast();
  
  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ["/api/dashboard"],
    queryFn: () => api.getDashboard(),
  });

  const handleQuickAction = (action: string) => {
    toast({
      title: "Feature Coming Soon",
      description: `${action} feature will be available soon!`,
    });
  };

  if (isLoading) {
    return (
      <AppShell title="Dashboard" subtitle="Welcome back, Ahmad Ali">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <Skeleton className="h-4 w-32 mb-4" />
                  <Skeleton className="h-8 w-16 mb-2" />
                  <Skeleton className="h-3 w-24" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </AppShell>
    );
  }

  const todayTimetable = dashboardData?.todayTimetable || [];
  const recentNotes = dashboardData?.recentNotes || [];
  const upcomingAssignments = dashboardData?.upcomingAssignments || [];
  const upcomingExams = dashboardData?.upcomingExams || [];

  return (
    <AppShell title="Dashboard" subtitle="Welcome back, Ahmad Ali">
      <div className="space-y-6">
        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <CalendarDays className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold">Today's Classes</h3>
              </div>
              <p className="text-2xl font-bold" data-testid="text-today-classes">
                {todayTimetable.length}
              </p>
              <p className="text-sm text-muted-foreground">
                {todayTimetable.length > 0 ? "2 completed, 4 upcoming" : "No classes today"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <UserCheck className="w-5 h-5 text-emerald-600" />
                <h3 className="text-lg font-semibold">Attendance</h3>
              </div>
              <p className="text-2xl font-bold text-emerald-600" data-testid="text-attendance-rate">
                94%
              </p>
              <p className="text-sm text-muted-foreground">This month</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <ClipboardList className="w-5 h-5 text-orange-600" />
                <h3 className="text-lg font-semibold">Pending Tasks</h3>
              </div>
              <p className="text-2xl font-bold text-orange-600" data-testid="text-pending-tasks">
                {upcomingAssignments.length}
              </p>
              <p className="text-sm text-muted-foreground">
                {upcomingAssignments.length} assignment{upcomingAssignments.length !== 1 ? 's' : ''}, {recentNotes.length} note{recentNotes.length !== 1 ? 's' : ''}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Today's Timetable */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-lg font-semibold">Today's Timetable</CardTitle>
              <span className="text-sm text-muted-foreground">Monday, Aug 22</span>
            </CardHeader>
            <CardContent className="space-y-3">
              {todayTimetable.length > 0 ? (
                todayTimetable.map((slot, index) => (
                  <div
                    key={slot.id}
                    className="flex items-center justify-between p-3 bg-muted rounded-lg"
                    data-testid={`timetable-slot-${index}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex flex-col items-center">
                        <span className="text-sm font-medium">{slot.startTime}</span>
                        <span className="text-xs text-muted-foreground">{slot.endTime}</span>
                      </div>
                      <div className="w-px h-8 bg-border"></div>
                      <div>
                        <p className="font-medium">
                          {dashboardData?.subjects.find(s => s.id === slot.subjectId)?.name || "Unknown Subject"}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Room {slot.room} • Teacher Name
                        </p>
                      </div>
                    </div>
                    <Badge variant={index === 0 ? "default" : "secondary"}>
                      {index === 0 ? "Current" : "Next"}
                    </Badge>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <CalendarDays className="w-12 h-12 mx-auto mb-2" />
                  <p>No classes scheduled for today</p>
                </div>
              )}
              
              <Button className="w-full mt-4" data-testid="button-view-full-timetable">
                View Full Timetable
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions & Recent Activity */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    className="flex flex-col items-center gap-2 h-auto p-4 bg-primary/10 hover:bg-primary/20 border-primary/20"
                    onClick={() => handleQuickAction("Mark Attendance")}
                    data-testid="button-mark-attendance"
                  >
                    <UserPlus className="w-6 h-6 text-primary" />
                    <span className="text-sm font-medium">Mark Attendance</span>
                  </Button>
                  
                  <Button
                    variant="outline"
                    className="flex flex-col items-center gap-2 h-auto p-4 bg-emerald-50 dark:bg-emerald-900/20 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 border-emerald-200 dark:border-emerald-800"
                    onClick={() => handleQuickAction("Upload Note")}
                    data-testid="button-upload-note"
                  >
                    <Upload className="w-6 h-6 text-emerald-600" />
                    <span className="text-sm font-medium">Upload Note</span>
                  </Button>
                  
                  <Button
                    variant="outline"
                    className="flex flex-col items-center gap-2 h-auto p-4 bg-orange-50 dark:bg-orange-900/20 hover:bg-orange-100 dark:hover:bg-orange-900/30 border-orange-200 dark:border-orange-800"
                    onClick={() => handleQuickAction("Create Assignment")}
                    data-testid="button-create-assignment"
                  >
                    <PlusCircle className="w-6 h-6 text-orange-600" />
                    <span className="text-sm font-medium">Assignment</span>
                  </Button>
                  
                  <Button
                    variant="outline"
                    className="flex flex-col items-center gap-2 h-auto p-4 bg-purple-50 dark:bg-purple-900/20 hover:bg-purple-100 dark:hover:bg-purple-900/30 border-purple-200 dark:border-purple-800"
                    onClick={() => handleQuickAction("View Analytics")}
                    data-testid="button-view-analytics"
                  >
                    <BarChart className="w-6 h-6 text-purple-600" />
                    <span className="text-sm font-medium">Analytics</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Notes */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-lg font-semibold">Recent Notes</CardTitle>
                <Button variant="link" className="h-auto p-0 text-primary">
                  View All
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentNotes.length > 0 ? (
                  recentNotes.map((note) => (
                    <div
                      key={note.id}
                      className="flex items-center gap-3 p-3 bg-muted rounded-lg"
                      data-testid={`recent-note-${note.id}`}
                    >
                      <div className="w-8 h-8 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center">
                        {note.type === "mcq" ? (
                          <HelpCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
                        ) : (
                          <FileText className="w-4 h-4 text-red-600 dark:text-red-400" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{note.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {dashboardData?.subjects.find(s => s.id === note.subjectId)?.name || "Unknown Subject"} • {new Date(note.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-muted-foreground">
                    <p className="text-sm">No notes available</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Upcoming Assignments & Exams */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upcoming Assignments */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-lg font-semibold">Upcoming Assignments</CardTitle>
              <Button variant="link" className="h-auto p-0 text-primary">
                View All
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingAssignments.length > 0 ? (
                upcomingAssignments.map((assignment) => (
                  <div
                    key={assignment.id}
                    className="flex items-center justify-between p-3 bg-muted rounded-lg"
                    data-testid={`upcoming-assignment-${assignment.id}`}
                  >
                    <div className="flex-1">
                      <p className="font-medium text-sm">{assignment.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {dashboardData?.subjects.find(s => s.id === assignment.subjectId)?.name || "Unknown Subject"} • Due: {assignment.dueDate}
                      </p>
                    </div>
                    <Badge variant="secondary">3 days left</Badge>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-muted-foreground">
                  <p className="text-sm">No assignments</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Upcoming Exams */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-lg font-semibold">Upcoming Exams</CardTitle>
              <Button variant="link" className="h-auto p-0 text-primary">
                View All
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingExams.length > 0 ? (
                upcomingExams.map((exam) => (
                  <div
                    key={exam.id}
                    className="flex items-center justify-between p-3 bg-muted rounded-lg"
                    data-testid={`upcoming-exam-${exam.id}`}
                  >
                    <div className="flex-1">
                      <p className="font-medium text-sm">{exam.title}</p>
                      <p className="text-xs text-muted-foreground">
                        Physics, Chemistry • {exam.date}
                      </p>
                    </div>
                    <Badge variant="destructive">24 days left</Badge>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-muted-foreground">
                  <p className="text-sm">No exams scheduled</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Attendance Analytics */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-6">
            <CardTitle className="text-lg font-semibold">Attendance Overview</CardTitle>
            <select className="px-3 py-1 bg-muted rounded text-sm border-0 focus:ring-2 focus:ring-ring">
              <option>This Month</option>
              <option>Last Month</option>
              <option>This Semester</option>
            </select>
          </CardHeader>
          <CardContent>
            <AttendanceChart />
            
            <div className="grid grid-cols-4 gap-4 mt-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-emerald-600" data-testid="text-present-days">18</p>
                <p className="text-xs text-muted-foreground">Present</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-red-600" data-testid="text-absent-days">1</p>
                <p className="text-xs text-muted-foreground">Absent</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-yellow-600" data-testid="text-late-days">0</p>
                <p className="text-xs text-muted-foreground">Late</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary" data-testid="text-overall-percentage">94%</p>
                <p className="text-xs text-muted-foreground">Overall</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
