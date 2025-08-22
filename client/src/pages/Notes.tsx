import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AppShell } from "@/components/app-shell/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/lib/api";
import { useRole } from "@/lib/hooks/useRole";
import { useToast } from "@/hooks/use-toast";
import {
  BookOpen,
  Upload,
  FileText,
  Image,
  HelpCircle,
  ExternalLink,
  Search,
  Plus,
} from "lucide-react";

export default function Notes() {
  const { isTeacher } = useRole();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    title: "",
    type: "text",
    content: "",
    subjectId: "sPhy",
  });

  const { data: notes, isLoading } = useQuery({
    queryKey: ["/api/notes"],
    queryFn: () => api.getNotes(),
  });

  const createNoteMutation = useMutation({
    mutationFn: (note: any) => api.createNote(note),
    onSuccess: () => {
      toast({
        title: "Note Created",
        description: "Your note has been uploaded successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/notes"] });
      setUploadDialogOpen(false);
      setUploadForm({ title: "", type: "text", content: "", subjectId: "sPhy" });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to upload note. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleUploadSubmit = () => {
    if (!uploadForm.title.trim()) {
      toast({
        title: "Error",
        description: "Please enter a title for the note.",
        variant: "destructive",
      });
      return;
    }

    createNoteMutation.mutate({
      ...uploadForm,
      teacherId: "t1", // Mock teacher ID
    });
  };

  // Filter notes
  const filteredNotes = (notes || []).filter((note) => {
    const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === "all" || note.type === selectedType;
    return matchesSearch && matchesType;
  });

  // Group notes by type
  const notesByType = {
    image: filteredNotes.filter((n) => n.type === "image"),
    pdf: filteredNotes.filter((n) => n.type === "pdf"),
    text: filteredNotes.filter((n) => n.type === "text"),
    mcq: filteredNotes.filter((n) => n.type === "mcq"),
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "image":
        return <Image className="w-4 h-4" />;
      case "pdf":
        return <FileText className="w-4 h-4" />;
      case "mcq":
        return <HelpCircle className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "image":
        return "text-blue-600 dark:text-blue-400";
      case "pdf":
        return "text-red-600 dark:text-red-400";
      case "mcq":
        return "text-purple-600 dark:text-purple-400";
      default:
        return "text-green-600 dark:text-green-400";
    }
  };

  const NoteCard = ({ note }: { note: any }) => (
    <div
      className="p-4 border rounded-lg hover:shadow-md transition-shadow"
      data-testid={`note-${note.id}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 bg-current/10 rounded-lg flex items-center justify-center ${getTypeColor(note.type)}`}>
            {getTypeIcon(note.type)}
          </div>
          <div>
            <h3 className="font-medium">{note.title}</h3>
            <p className="text-sm text-muted-foreground">
              Physics • {new Date(note.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        <Badge variant="secondary" className="capitalize">
          {note.type}
        </Badge>
      </div>
      
      {note.type === "text" && note.content && (
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {note.content}
        </p>
      )}
      
      <div className="flex justify-end">
        <Button variant="ghost" size="sm" data-testid={`button-view-${note.id}`}>
          <ExternalLink className="w-4 h-4 mr-2" />
          View
        </Button>
      </div>
    </div>
  );

  return (
    <AppShell title="Notes" subtitle="Access and manage study materials">
      <div className="space-y-6">
        {/* Header Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64"
                data-testid="input-search-notes"
              />
            </div>
          </div>
          
          {isTeacher && (
            <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-upload-note">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Note
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Upload New Note</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={uploadForm.title}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="Enter note title"
                      data-testid="input-note-title"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="type">Type</Label>
                    <select
                      id="type"
                      value={uploadForm.type}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, type: e.target.value }))}
                      className="w-full p-2 border rounded-md"
                      data-testid="select-note-type"
                    >
                      <option value="text">Text Note</option>
                      <option value="pdf">PDF Document</option>
                      <option value="image">Image</option>
                      <option value="mcq">MCQ Questions</option>
                    </select>
                  </div>
                  
                  {uploadForm.type === "text" && (
                    <div>
                      <Label htmlFor="content">Content</Label>
                      <Textarea
                        id="content"
                        value={uploadForm.content}
                        onChange={(e) => setUploadForm(prev => ({ ...prev, content: e.target.value }))}
                        placeholder="Enter note content"
                        rows={4}
                        data-testid="textarea-note-content"
                      />
                    </div>
                  )}
                  
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setUploadDialogOpen(false)}
                      data-testid="button-cancel-upload"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleUploadSubmit}
                      disabled={createNoteMutation.isPending}
                      data-testid="button-submit-upload"
                    >
                      {createNoteMutation.isPending ? "Uploading..." : "Upload"}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>

        {/* Notes Content */}
        <Tabs value={selectedType} onValueChange={setSelectedType}>
          <TabsList>
            <TabsTrigger value="all">All Notes</TabsTrigger>
            <TabsTrigger value="pdf">PDFs</TabsTrigger>
            <TabsTrigger value="image">Images</TabsTrigger>
            <TabsTrigger value="text">Text Notes</TabsTrigger>
            <TabsTrigger value="mcq">MCQs</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNotes.length > 0 ? (
                filteredNotes.map((note) => (
                  <NoteCard key={note.id} note={note} />
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <BookOpen className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mb-2">No Notes Found</h3>
                  <p className="text-muted-foreground">
                    {searchQuery ? "No notes match your search criteria." : "No notes have been uploaded yet."}
                  </p>
                </div>
              )}
            </div>
          </TabsContent>

          {["pdf", "image", "text", "mcq"].map((type) => (
            <TabsContent key={type} value={type} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {notesByType[type as keyof typeof notesByType].length > 0 ? (
                  notesByType[type as keyof typeof notesByType].map((note) => (
                    <NoteCard key={note.id} note={note} />
                  ))
                ) : (
                  <div className="col-span-full text-center py-12">
                    <div className={`w-16 h-16 mx-auto mb-4 bg-current/10 rounded-lg flex items-center justify-center ${getTypeColor(type)}`}>
                      {getTypeIcon(type)}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">No {type.toUpperCase()} Notes</h3>
                    <p className="text-muted-foreground">
                      No {type} notes have been uploaded yet.
                    </p>
                    {isTeacher && (
                      <Button
                        variant="link"
                        className="mt-2"
                        onClick={() => setUploadDialogOpen(true)}
                        data-testid={`button-upload-${type}`}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Upload {type} Note
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </AppShell>
  );
}
