import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/app-shell/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useRole } from "@/lib/hooks/useRole";
import { useToast } from "@/hooks/use-toast";
import {
  FileText,
  Plus,
  Calendar,
  Users,
  BookOpen,
  Trophy,
  Edit,
  Trash2,
} from "lucide-react";

export default function Exams() {
  const { isAdmin, isTeacher, isStudent } = useRole();
  const { toast } = useToast();
  
  const [createExamOpen, setCreateExamOpen] = useState(false);
  const [examForm, setExamForm] = useState({
    title: "",
    date: "",
    subjects: [] as string[],
    classId: "c9A",
  });

  // Mock data for demonstration
  const mockExams = [
    {
      id: "e1",
      title: "Mid Term Exam",
      date: "2025-09-15",
      classId: "c9A",
      subjects: ["sPhy", "sChem"],
    },
    {
      id: "e2",
      title: "Monthly Test",
      date: "2025-08-30",
      classId: "c9A",
      subjects: ["sPhy"],
    },
  ];

  const mockResults = [
    {
      id: "r1",
      examId: "e2",
      studentId: "st1",
      subjectId: "sPhy",
      marksObtained: 18,
      totalMarks: 25,
      studentName: "Ahmad Ali",
      rollNo: "09-001",
    },
  ];

  const handleCreateExam = () => {
    if (!examForm.title.trim() || !examForm.date) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Exam Created",
      description: "The exam has been scheduled successfully.",
    });
    setCreateExamOpen(false);
    setExamForm({ title: "", date: "", subjects: [], classId: "c9A" });
  };

  const getDaysUntilExam = (examDate: string) => {
    const exam = new Date(examDate);
    const now = new Date();
    const diffTime = exam.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getExamStatusBadge = (daysUntil: number) => {
    if (daysUntil < 0) {
      return <Badge variant="secondary">Completed</Badge>;
    } else if (daysUntil === 0) {
      return <Badge variant="default">Today</Badge>;
    } else if (daysUntil <= 7) {
      return <Badge variant="destructive">Upcoming</Badge>;
    } else {
      return <Badge variant="outline">{daysUntil} days</Badge>;
    }
  };

  if (isStudent) {
    return (
      <AppShell title="Exams & Results" subtitle="View exam schedules and results">
        <div className="space-y-6">
          <Tabs defaultValue="schedule" className="space-y-4">
            <TabsList>
              <TabsTrigger value="schedule">Exam Schedule</TabsTrigger>
              <TabsTrigger value="results">My Results</TabsTrigger>
            </TabsList>

            <TabsContent value="schedule" className="space-y-6">
              <div className="grid gap-6">
                {mockExams.map((exam) => {
                  const daysUntil = getDaysUntilExam(exam.date);
                  
                  return (
                    <Card key={exam.id} data-testid={`exam-${exam.id}`}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold mb-2">{exam.title}</h3>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {exam.date}
                              </div>
                              <div className="flex items-center gap-1">
                                <BookOpen className="w-4 h-4" />
                                Physics, Chemistry
                              </div>
                              <div className="flex items-center gap-1">
                                <Users className="w-4 h-4" />
                                9th A
                              </div>
                            </div>
                          </div>
                          {getExamStatusBadge(daysUntil)}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="results" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="w-5 h-5" />
                    Exam Results
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Exam</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead>Marks</TableHead>
                        <TableHead>Percentage</TableHead>
                        <TableHead>Grade</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockResults.map((result) => {
                        const percentage = (result.marksObtained / result.totalMarks) * 100;
                        const grade = percentage >= 80 ? "A" : percentage >= 70 ? "B" : percentage >= 60 ? "C" : percentage >= 50 ? "D" : "F";
                        
                        return (
                          <TableRow key={result.id} data-testid={`result-${result.id}`}>
                            <TableCell className="font-medium">Monthly Test</TableCell>
                            <TableCell>Physics</TableCell>
                            <TableCell>{result.marksObtained}/{result.totalMarks}</TableCell>
                            <TableCell>
                              <Badge variant={percentage >= 70 ? "default" : percentage >= 50 ? "secondary" : "destructive"}>
                                {percentage.toFixed(1)}%
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant={grade === "A" || grade === "B" ? "default" : grade === "C" || grade === "D" ? "secondary" : "destructive"}>
                                {grade}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                  
                  {mockResults.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      <Trophy className="w-12 h-12 mx-auto mb-2" />
                      <p>No results available yet</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Exam Management" subtitle="Schedule exams and manage results">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">Exam Management</h2>
            <p className="text-muted-foreground">
              {isAdmin ? "Manage exam schedules and oversee results" : "Schedule exams and enter marks"}
            </p>
          </div>
          
          {(isAdmin || isTeacher) && (
            <Dialog open={createExamOpen} onOpenChange={setCreateExamOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-create-exam">
                  <Plus className="w-4 h-4 mr-2" />
                  Schedule Exam
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Schedule New Exam</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="examTitle">Exam Title *</Label>
                    <Input
                      id="examTitle"
                      value={examForm.title}
                      onChange={(e) => setExamForm(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="e.g., Mid Term Exam"
                      data-testid="input-exam-title"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="examDate">Date *</Label>
                    <Input
                      id="examDate"
                      type="date"
                      value={examForm.date}
                      onChange={(e) => setExamForm(prev => ({ ...prev, date: e.target.value }))}
                      data-testid="input-exam-date"
                    />
                  </div>
                  
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setCreateExamOpen(false)}
                      data-testid="button-cancel-exam"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleCreateExam}
                      data-testid="button-submit-exam"
                    >
                      Schedule Exam
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>

        <Tabs defaultValue="schedule" className="space-y-4">
          <TabsList>
            <TabsTrigger value="schedule">Exam Schedule</TabsTrigger>
            <TabsTrigger value="results">Results Management</TabsTrigger>
          </TabsList>

          <TabsContent value="schedule" className="space-y-6">
            <div className="grid gap-6">
              {mockExams.map((exam) => {
                const daysUntil = getDaysUntilExam(exam.date);
                
                return (
                  <Card key={exam.id} data-testid={`exam-card-${exam.id}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold mb-2">{exam.title}</h3>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {exam.date}
                            </div>
                            <div className="flex items-center gap-1">
                              <BookOpen className="w-4 h-4" />
                              Physics, Chemistry
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              9th A
                            </div>
                          </div>
                        </div>
                        {getExamStatusBadge(daysUntil)}
                      </div>
                      
                      {(isAdmin || isTeacher) && (
                        <div className="flex justify-end gap-2 pt-4 border-t">
                          <Button variant="ghost" size="sm" data-testid={`button-edit-exam-${exam.id}`}>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </Button>
                          <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" data-testid={`button-delete-exam-${exam.id}`}>
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
              
              {mockExams.length === 0 && (
                <Card>
                  <CardContent className="text-center py-12">
                    <FileText className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-semibold mb-2">No Exams Scheduled</h3>
                    <p className="text-muted-foreground mb-4">
                      No exams have been scheduled yet.
                    </p>
                    {(isAdmin || isTeacher) && (
                      <Button onClick={() => setCreateExamOpen(true)} data-testid="button-create-first-exam">
                        <Plus className="w-4 h-4 mr-2" />
                        Schedule First Exam
                      </Button>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="results" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5" />
                  Enter Marks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <Trophy className="w-12 h-12 mx-auto mb-2" />
                  <p>Select an exam to enter marks</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
}
