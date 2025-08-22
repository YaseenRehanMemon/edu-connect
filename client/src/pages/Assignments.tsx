import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AppShell } from "@/components/app-shell/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { api } from "@/lib/api";
import { useRole } from "@/lib/hooks/useRole";
import { useToast } from "@/hooks/use-toast";
import { ClipboardList, Plus, Calendar, Clock } from "lucide-react";

export default function Assignments() {
  const { isTeacher, isStudent } = useRole();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [assignmentForm, setAssignmentForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    subjectId: "sChem",
    classId: "c9A",
  });

  const { data: assignments, isLoading } = useQuery({
    queryKey: ["/api/assignments"],
    queryFn: () => api.getAssignments(),
  });

  const createAssignmentMutation = useMutation({
    mutationFn: (assignment: any) => api.createAssignment(assignment),
    onSuccess: () => {
      toast({
        title: "Assignment Created",
        description: "The assignment has been created successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/assignments"] });
      setCreateDialogOpen(false);
      setAssignmentForm({ title: "", description: "", dueDate: "", subjectId: "sChem", classId: "c9A" });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create assignment. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleCreateSubmit = () => {
    if (!assignmentForm.title.trim() || !assignmentForm.dueDate) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    createAssignmentMutation.mutate(assignmentForm);
  };

  const getDaysLeft = (dueDate: string) => {
    const due = new Date(dueDate);
    const now = new Date();
    const diffTime = due.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getStatusBadge = (daysLeft: number) => {
    if (daysLeft < 0) {
      return <Badge variant="destructive">Overdue</Badge>;
    } else if (daysLeft === 0) {
      return <Badge variant="destructive">Due Today</Badge>;
    } else if (daysLeft <= 3) {
      return <Badge variant="secondary">Due Soon</Badge>;
    } else {
      return <Badge variant="outline">{daysLeft} days left</Badge>;
    }
  };

  return (
    <AppShell title="Assignments" subtitle="Manage and track assignments">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">
              {isTeacher ? "Manage Assignments" : "My Assignments"}
            </h2>
            <p className="text-muted-foreground">
              {isTeacher 
                ? "Create and manage assignments for your classes" 
                : "View and submit your assignments"
              }
            </p>
          </div>
          
          {isTeacher && (
            <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-create-assignment">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Assignment
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Create New Assignment</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title">Title *</Label>
                    <Input
                      id="title"
                      value={assignmentForm.title}
                      onChange={(e) => setAssignmentForm(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="Assignment title"
                      data-testid="input-assignment-title"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <select
                      id="subject"
                      value={assignmentForm.subjectId}
                      onChange={(e) => setAssignmentForm(prev => ({ ...prev, subjectId: e.target.value }))}
                      className="w-full p-2 border rounded-md"
                      data-testid="select-assignment-subject"
                    >
                      <option value="sChem">Chemistry</option>
                      <option value="sPhy">Physics</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="dueDate">Due Date *</Label>
                    <Input
                      id="dueDate"
                      type="date"
                      value={assignmentForm.dueDate}
                      onChange={(e) => setAssignmentForm(prev => ({ ...prev, dueDate: e.target.value }))}
                      data-testid="input-assignment-due-date"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={assignmentForm.description}
                      onChange={(e) => setAssignmentForm(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Assignment instructions and details"
                      rows={3}
                      data-testid="textarea-assignment-description"
                    />
                  </div>
                  
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setCreateDialogOpen(false)}
                      data-testid="button-cancel-assignment"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleCreateSubmit}
                      disabled={createAssignmentMutation.isPending}
                      data-testid="button-submit-assignment"
                    >
                      {createAssignmentMutation.isPending ? "Creating..." : "Create"}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>

        {/* Assignments List */}
        <div className="grid gap-6">
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <Card key={i}>
                  <CardContent className="p-6">
                    <div className="animate-pulse">
                      <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-muted rounded w-1/2 mb-4"></div>
                      <div className="h-3 bg-muted rounded w-full"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : assignments && assignments.length > 0 ? (
            assignments.map((assignment) => {
              const daysLeft = getDaysLeft(assignment.dueDate);
              
              return (
                <Card key={assignment.id} data-testid={`assignment-${assignment.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-2">{assignment.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                          <div className="flex items-center gap-1">
                            <ClipboardList className="w-4 h-4" />
                            Chemistry
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            Due: {assignment.dueDate}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {Math.abs(daysLeft) === 0 ? "Today" : `${Math.abs(daysLeft)} days ${daysLeft < 0 ? "overdue" : "left"}`}
                          </div>
                        </div>
                        {assignment.description && (
                          <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                            {assignment.description}
                          </p>
                        )}
                      </div>
                      
                      <div className="flex flex-col items-end gap-2">
                        {getStatusBadge(daysLeft)}
                        {isStudent && (
                          <Button size="sm" data-testid={`button-submit-${assignment.id}`}>
                            Submit
                          </Button>
                        )}
                      </div>
                    </div>
                    
                    {isTeacher && (
                      <div className="flex justify-end gap-2 pt-4 border-t">
                        <Button variant="ghost" size="sm" data-testid={`button-edit-${assignment.id}`}>
                          Edit
                        </Button>
                        <Button variant="ghost" size="sm" data-testid={`button-submissions-${assignment.id}`}>
                          View Submissions
                        </Button>
                        <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" data-testid={`button-delete-${assignment.id}`}>
                          Delete
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <ClipboardList className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No Assignments</h3>
                <p className="text-muted-foreground mb-4">
                  {isTeacher 
                    ? "You haven't created any assignments yet." 
                    : "No assignments have been posted yet."
                  }
                </p>
                {isTeacher && (
                  <Button onClick={() => setCreateDialogOpen(true)} data-testid="button-create-first-assignment">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Your First Assignment
                  </Button>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AppShell>
  );
}
