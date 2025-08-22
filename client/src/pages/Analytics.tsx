import { AppShell } from "@/components/app-shell/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AttendanceChart } from "@/components/charts/AttendanceChart";
import { useRole } from "@/lib/hooks/useRole";
import {
  BarChart3,
  Users,
  TrendingUp,
  Award,
  AlertCircle,
  BookOpen,
  Calendar,
  Target,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["hsl(var(--primary))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))"];

export default function Analytics() {
  const { isAdmin, isTeacher, isStudent } = useRole();

  // Mock data for charts
  const attendanceByClass = [
    { class: "9th A", attendance: 92 },
    { class: "9th B", attendance: 87 },
    { class: "10th A", attendance: 94 },
    { class: "10th B", attendance: 89 },
    { class: "11th A", attendance: 91 },
    { class: "11th B", attendance: 85 },
  ];

  const subjectPerformance = [
    { subject: "Physics", average: 76 },
    { subject: "Chemistry", average: 82 },
    { subject: "Mathematics", average: 79 },
    { subject: "English", average: 85 },
    { subject: "Biology", average: 88 },
  ];

  const attendanceDistribution = [
    { name: "Present", value: 85, count: 1785 },
    { name: "Absent", value: 10, count: 210 },
    { name: "Late", value: 5, count: 105 },
  ];

  const topPerformers = [
    { id: 1, name: "Ahmad Ali", rollNo: "09-001", class: "9th A", average: 94.5 },
    { id: 2, name: "Sara Khan", rollNo: "09-002", class: "9th A", average: 92.8 },
    { id: 3, name: "Hassan Ahmed", rollNo: "10-015", class: "10th A", average: 91.2 },
    { id: 4, name: "Fatima Sheikh", rollNo: "09-005", class: "9th B", average: 90.7 },
    { id: 5, name: "Ali Hassan", rollNo: "10-008", class: "10th B", average: 89.9 },
  ];

  const lowAttendanceStudents = [
    { id: 1, name: "Student A", rollNo: "09-010", class: "9th A", attendance: 65 },
    { id: 2, name: "Student B", rollNo: "10-020", class: "10th B", attendance: 68 },
    { id: 3, name: "Student C", rollNo: "09-025", class: "9th B", attendance: 72 },
  ];

  if (isStudent) {
    return (
      <AppShell title="My Analytics" subtitle="Track your academic progress">
        <div className="space-y-6">
          {/* Student Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-5 h-5 text-blue-600" />
                  <h3 className="font-semibold">Overall Average</h3>
                </div>
                <p className="text-2xl font-bold text-blue-600" data-testid="text-overall-average">
                  87.5%
                </p>
                <p className="text-sm text-muted-foreground">All subjects</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-semibold">Best Subject</h3>
                </div>
                <p className="text-2xl font-bold text-emerald-600" data-testid="text-best-subject">
                  Chemistry
                </p>
                <p className="text-sm text-muted-foreground">94% average</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-orange-600" />
                  <h3 className="font-semibold">Improvement</h3>
                </div>
                <p className="text-2xl font-bold text-orange-600" data-testid="text-improvement">
                  +5.2%
                </p>
                <p className="text-sm text-muted-foreground">From last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  <h3 className="font-semibold">Class Rank</h3>
                </div>
                <p className="text-2xl font-bold text-purple-600" data-testid="text-class-rank">
                  3rd
                </p>
                <p className="text-sm text-muted-foreground">Out of 45 students</p>
              </CardContent>
            </Card>
          </div>

          {/* Student Performance Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Subject Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={subjectPerformance}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="subject" className="fill-muted-foreground" fontSize={12} />
                  <YAxis className="fill-muted-foreground" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="average" fill="hsl(var(--primary))" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Attendance Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Attendance Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <AttendanceChart />
            </CardContent>
          </Card>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Analytics Dashboard" subtitle="Comprehensive insights and reports">
      <div className="space-y-6">
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="attendance">Attendance</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold">Total Students</h3>
                  </div>
                  <p className="text-2xl font-bold" data-testid="text-total-students">
                    2,450
                  </p>
                  <p className="text-sm text-muted-foreground">Across all classes</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="w-5 h-5 text-emerald-600" />
                    <h3 className="font-semibold">Average Performance</h3>
                  </div>
                  <p className="text-2xl font-bold text-emerald-600" data-testid="text-average-performance">
                    82.4%
                  </p>
                  <p className="text-sm text-muted-foreground">All subjects</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold">Attendance Rate</h3>
                  </div>
                  <p className="text-2xl font-bold text-blue-600" data-testid="text-attendance-rate">
                    89.2%
                  </p>
                  <p className="text-sm text-muted-foreground">This month</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="w-5 h-5 text-orange-600" />
                    <h3 className="font-semibold">At Risk Students</h3>
                  </div>
                  <p className="text-2xl font-bold text-orange-600" data-testid="text-at-risk-students">
                    47
                  </p>
                  <p className="text-sm text-muted-foreground">Below 75% attendance</p>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Class-wise Attendance</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={attendanceByClass}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="class" className="fill-muted-foreground" fontSize={12} />
                      <YAxis className="fill-muted-foreground" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Bar dataKey="attendance" fill="hsl(var(--primary))" radius={4} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Subject Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={subjectPerformance}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="subject" className="fill-muted-foreground" fontSize={12} />
                      <YAxis className="fill-muted-foreground" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Bar dataKey="average" fill="hsl(var(--chart-2))" radius={4} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="attendance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Attendance Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={attendanceDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {attendanceDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Low Attendance Alert</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Class</TableHead>
                        <TableHead>Attendance</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {lowAttendanceStudents.map((student) => (
                        <TableRow key={student.id} data-testid={`low-attendance-${student.id}`}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{student.name}</p>
                              <p className="text-sm text-muted-foreground">{student.rollNo}</p>
                            </div>
                          </TableCell>
                          <TableCell>{student.class}</TableCell>
                          <TableCell>
                            <Badge variant="destructive">{student.attendance}%</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Monthly Attendance Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <AttendanceChart />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Top Performers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Rank</TableHead>
                        <TableHead>Student</TableHead>
                        <TableHead>Class</TableHead>
                        <TableHead>Average</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {topPerformers.map((student, index) => (
                        <TableRow key={student.id} data-testid={`top-performer-${student.id}`}>
                          <TableCell>
                            <Badge variant={index < 3 ? "default" : "secondary"}>
                              #{index + 1}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{student.name}</p>
                              <p className="text-sm text-muted-foreground">{student.rollNo}</p>
                            </div>
                          </TableCell>
                          <TableCell>{student.class}</TableCell>
                          <TableCell>
                            <Badge variant="default">{student.average}%</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Subject Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={subjectPerformance} layout="horizontal">
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis type="number" className="fill-muted-foreground" fontSize={12} />
                      <YAxis type="category" dataKey="subject" className="fill-muted-foreground" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Bar dataKey="average" fill="hsl(var(--chart-3))" radius={4} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-emerald-600" />
                    Key Insights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                    <p className="text-sm font-medium text-emerald-800 dark:text-emerald-200">
                      📈 Overall performance improved by 3.2% this month
                    </p>
                  </div>
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
                      🎯 Biology shows highest average scores (88%)
                    </p>
                  </div>
                  <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <p className="text-sm font-medium text-orange-800 dark:text-orange-200">
                      ⚠️ 47 students need attendance intervention
                    </p>
                  </div>
                  <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <p className="text-sm font-medium text-purple-800 dark:text-purple-200">
                      🏆 9th A leads in overall class performance
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" />
                    Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 border rounded-lg">
                    <p className="text-sm font-medium mb-1">Focus Areas</p>
                    <p className="text-sm text-muted-foreground">
                      Mathematics needs additional support sessions
                    </p>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <p className="text-sm font-medium mb-1">Attendance</p>
                    <p className="text-sm text-muted-foreground">
                      Implement early morning calls for low-attendance students
                    </p>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <p className="text-sm font-medium mb-1">Recognition</p>
                    <p className="text-sm text-muted-foreground">
                      Celebrate top performers in monthly assembly
                    </p>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <p className="text-sm font-medium mb-1">Parent Engagement</p>
                    <p className="text-sm text-muted-foreground">
                      Schedule meetings for students below 75% performance
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
}
