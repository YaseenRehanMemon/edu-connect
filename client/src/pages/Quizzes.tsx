import { useState } from "react";
import { AppShell } from "@/components/app-shell/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { useRole } from "@/lib/hooks/useRole";
import { useToast } from "@/hooks/use-toast";
import {
  HelpCircle,
  Plus,
  Clock,
  BookOpen,
  Trophy,
  Play,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
} from "lucide-react";

interface Question {
  id: string;
  stem: string;
  options: string[];
  correct: number;
  explanation?: string;
}

interface Quiz {
  id: string;
  title: string;
  subjectId: string;
  timeLimit: number;
  questions: Question[];
  createdAt: string;
}

export default function Quizzes() {
  const { isTeacher, isStudent } = useRole();
  const { toast } = useToast();
  
  const [createQuizOpen, setCreateQuizOpen] = useState(false);
  const [takeQuizOpen, setTakeQuizOpen] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(900); // 15 minutes in seconds
  const [quizCompleted, setQuizCompleted] = useState(false);
  
  const [quizForm, setQuizForm] = useState({
    title: "",
    subjectId: "sPhy",
    timeLimit: 15,
    questions: [] as Omit<Question, 'id'>[],
  });
  
  const [newQuestion, setNewQuestion] = useState({
    stem: "",
    options: ["", "", "", ""],
    correct: 0,
    explanation: "",
  });

  // Mock data
  const mockQuizzes: Quiz[] = [
    {
      id: "q1",
      title: "Physics Chapter 1 - Measurement",
      subjectId: "sPhy",
      timeLimit: 15,
      questions: [
        {
          id: "q1-1",
          stem: "What is the SI unit of force?",
          options: ["Joule", "Newton", "Watt", "Pascal"],
          correct: 1,
          explanation: "Newton is the SI unit of force, named after Sir Isaac Newton.",
        },
        {
          id: "q1-2", 
          stem: "Which instrument is used to measure length?",
          options: ["Thermometer", "Ruler", "Barometer", "Voltmeter"],
          correct: 1,
        },
      ],
      createdAt: "2025-08-20",
    },
  ];

  const handleCreateQuiz = () => {
    if (!quizForm.title.trim() || quizForm.questions.length === 0) {
      toast({
        title: "Error",
        description: "Please add a title and at least one question.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Quiz Created",
      description: "Your quiz has been created successfully.",
    });
    
    setCreateQuizOpen(false);
    setQuizForm({ title: "", subjectId: "sPhy", timeLimit: 15, questions: [] });
  };

  const handleAddQuestion = () => {
    if (!newQuestion.stem.trim() || newQuestion.options.some(opt => !opt.trim())) {
      toast({
        title: "Error",
        description: "Please fill in the question and all options.",
        variant: "destructive",
      });
      return;
    }

    setQuizForm(prev => ({
      ...prev,
      questions: [...prev.questions, newQuestion],
    }));
    
    setNewQuestion({ stem: "", options: ["", "", "", ""], correct: 0, explanation: "" });
    toast({
      title: "Question Added",
      description: "Question has been added to the quiz.",
    });
  };

  const handleTakeQuiz = (quizId: string) => {
    setTakeQuizOpen(quizId);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setQuizCompleted(false);
    
    const quiz = mockQuizzes.find(q => q.id === quizId);
    if (quiz) {
      setTimeLeft(quiz.timeLimit * 60);
    }
  };

  const handleAnswerSelect = (questionId: string, answerIndex: number) => {
    setSelectedAnswers(prev => ({ ...prev, [questionId]: answerIndex }));
  };

  const handleSubmitQuiz = () => {
    const quiz = mockQuizzes.find(q => q.id === takeQuizOpen);
    if (!quiz) return;

    let correct = 0;
    quiz.questions.forEach(question => {
      if (selectedAnswers[question.id] === question.correct) {
        correct++;
      }
    });

    const score = (correct / quiz.questions.length) * 100;
    
    setQuizCompleted(true);
    toast({
      title: "Quiz Completed!",
      description: `You scored ${correct}/${quiz.questions.length} (${score.toFixed(1)}%)`,
    });
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (isStudent) {
    return (
      <AppShell title="Quizzes" subtitle="Take quizzes and test your knowledge">
        <div className="space-y-6">
          {/* Available Quizzes */}
          <div className="grid gap-6">
            {mockQuizzes.map((quiz) => (
              <Card key={quiz.id} data-testid={`quiz-${quiz.id}`}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2">{quiz.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                        <div className="flex items-center gap-1">
                          <BookOpen className="w-4 h-4" />
                          Physics
                        </div>
                        <div className="flex items-center gap-1">
                          <HelpCircle className="w-4 h-4" />
                          {quiz.questions.length} questions
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {quiz.timeLimit} minutes
                        </div>
                      </div>
                    </div>
                    <Button
                      onClick={() => handleTakeQuiz(quiz.id)}
                      data-testid={`button-take-quiz-${quiz.id}`}
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Take Quiz
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Take Quiz Dialog */}
          <Dialog open={takeQuizOpen !== null} onOpenChange={() => setTakeQuizOpen(null)}>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              {takeQuizOpen && (
                <div>
                  {!quizCompleted ? (
                    <div>
                      <DialogHeader className="mb-6">
                        <div className="flex items-center justify-between">
                          <DialogTitle>Physics Chapter 1 - Measurement</DialogTitle>
                          <Badge variant="outline" className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatTime(timeLeft)}
                          </Badge>
                        </div>
                        <Progress 
                          value={((currentQuestionIndex + 1) / mockQuizzes[0].questions.length) * 100}
                          className="mt-2"
                        />
                      </DialogHeader>

                      <div className="space-y-6">
                        {mockQuizzes[0].questions.map((question, index) => (
                          <div
                            key={question.id}
                            className={`${index === currentQuestionIndex ? 'block' : 'hidden'}`}
                          >
                            <h3 className="text-lg font-medium mb-4">
                              {index + 1}. {question.stem}
                            </h3>
                            
                            <RadioGroup
                              value={selectedAnswers[question.id]?.toString() || ""}
                              onValueChange={(value) => handleAnswerSelect(question.id, parseInt(value))}
                              className="space-y-3"
                            >
                              {question.options.map((option, optionIndex) => (
                                <div key={optionIndex} className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/50">
                                  <RadioGroupItem value={optionIndex.toString()} id={`${question.id}-${optionIndex}`} />
                                  <Label htmlFor={`${question.id}-${optionIndex}`} className="flex-1 cursor-pointer">
                                    {option}
                                  </Label>
                                </div>
                              ))}
                            </RadioGroup>
                          </div>
                        ))}

                        <div className="flex justify-between pt-6 border-t">
                          <Button
                            variant="outline"
                            onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
                            disabled={currentQuestionIndex === 0}
                            data-testid="button-previous-question"
                          >
                            Previous
                          </Button>
                          
                          {currentQuestionIndex === mockQuizzes[0].questions.length - 1 ? (
                            <Button
                              onClick={handleSubmitQuiz}
                              data-testid="button-submit-quiz"
                            >
                              Submit Quiz
                            </Button>
                          ) : (
                            <Button
                              onClick={() => setCurrentQuestionIndex(currentQuestionIndex + 1)}
                              data-testid="button-next-question"
                            >
                              Next
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Trophy className="w-16 h-16 mx-auto mb-4 text-yellow-500" />
                      <h3 className="text-xl font-semibold mb-2">Quiz Completed!</h3>
                      
                      <div className="space-y-4 mt-6">
                        {mockQuizzes[0].questions.map((question, index) => (
                          <div key={question.id} className="text-left p-4 border rounded-lg">
                            <p className="font-medium mb-2">{index + 1}. {question.stem}</p>
                            <div className="space-y-2">
                              {question.options.map((option, optionIndex) => (
                                <div
                                  key={optionIndex}
                                  className={`flex items-center gap-2 p-2 rounded ${
                                    optionIndex === question.correct
                                      ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200'
                                      : selectedAnswers[question.id] === optionIndex && optionIndex !== question.correct
                                      ? 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200'
                                      : ''
                                  }`}
                                >
                                  {optionIndex === question.correct ? (
                                    <CheckCircle className="w-4 h-4" />
                                  ) : selectedAnswers[question.id] === optionIndex ? (
                                    <XCircle className="w-4 h-4" />
                                  ) : (
                                    <div className="w-4 h-4" />
                                  )}
                                  <span>{option}</span>
                                </div>
                              ))}
                            </div>
                            {question.explanation && (
                              <p className="text-sm text-muted-foreground mt-2 italic">
                                {question.explanation}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                      
                      <Button
                        onClick={() => setTakeQuizOpen(null)}
                        className="mt-6"
                        data-testid="button-close-results"
                      >
                        Close
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Quiz Management" subtitle="Create and manage quizzes for students">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">Quiz Management</h2>
            <p className="text-muted-foreground">Create interactive quizzes for your students</p>
          </div>
          
          <Dialog open={createQuizOpen} onOpenChange={setCreateQuizOpen}>
            <DialogTrigger asChild>
              <Button data-testid="button-create-quiz">
                <Plus className="w-4 h-4 mr-2" />
                Create Quiz
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Quiz</DialogTitle>
              </DialogHeader>
              
              <Tabs defaultValue="details" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="details">Quiz Details</TabsTrigger>
                  <TabsTrigger value="questions">Questions ({quizForm.questions.length})</TabsTrigger>
                </TabsList>
                
                <TabsContent value="details" className="space-y-4">
                  <div>
                    <Label htmlFor="quizTitle">Quiz Title *</Label>
                    <Input
                      id="quizTitle"
                      value={quizForm.title}
                      onChange={(e) => setQuizForm(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="e.g., Physics Chapter 1 Quiz"
                      data-testid="input-quiz-title"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <select
                      id="subject"
                      value={quizForm.subjectId}
                      onChange={(e) => setQuizForm(prev => ({ ...prev, subjectId: e.target.value }))}
                      className="w-full p-2 border rounded-md"
                      data-testid="select-quiz-subject"
                    >
                      <option value="sPhy">Physics</option>
                      <option value="sChem">Chemistry</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="timeLimit">Time Limit (minutes)</Label>
                    <Input
                      id="timeLimit"
                      type="number"
                      min="5"
                      max="180"
                      value={quizForm.timeLimit}
                      onChange={(e) => setQuizForm(prev => ({ ...prev, timeLimit: parseInt(e.target.value) || 15 }))}
                      data-testid="input-quiz-time-limit"
                    />
                  </div>
                </TabsContent>
                
                <TabsContent value="questions" className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">Add New Question</h4>
                    
                    <div>
                      <Label htmlFor="questionStem">Question *</Label>
                      <Textarea
                        id="questionStem"
                        value={newQuestion.stem}
                        onChange={(e) => setNewQuestion(prev => ({ ...prev, stem: e.target.value }))}
                        placeholder="Enter your question here..."
                        data-testid="textarea-question-stem"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Options *</Label>
                      {newQuestion.options.map((option, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <Input
                            value={option}
                            onChange={(e) => {
                              const newOptions = [...newQuestion.options];
                              newOptions[index] = e.target.value;
                              setNewQuestion(prev => ({ ...prev, options: newOptions }));
                            }}
                            placeholder={`Option ${index + 1}`}
                            data-testid={`input-option-${index}`}
                          />
                          <RadioGroup
                            value={newQuestion.correct.toString()}
                            onValueChange={(value) => setNewQuestion(prev => ({ ...prev, correct: parseInt(value) }))}
                          >
                            <RadioGroupItem value={index.toString()} id={`correct-${index}`} />
                          </RadioGroup>
                        </div>
                      ))}
                      <p className="text-xs text-muted-foreground">Select the correct answer using the radio buttons</p>
                    </div>
                    
                    <div>
                      <Label htmlFor="explanation">Explanation (optional)</Label>
                      <Textarea
                        id="explanation"
                        value={newQuestion.explanation}
                        onChange={(e) => setNewQuestion(prev => ({ ...prev, explanation: e.target.value }))}
                        placeholder="Explain why this is the correct answer..."
                        data-testid="textarea-question-explanation"
                      />
                    </div>
                    
                    <Button onClick={handleAddQuestion} data-testid="button-add-question">
                      Add Question
                    </Button>
                  </div>
                  
                  {/* Existing Questions */}
                  {quizForm.questions.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="font-medium">Questions Added ({quizForm.questions.length})</h4>
                      {quizForm.questions.map((question, index) => (
                        <div key={index} className="p-3 border rounded-lg">
                          <p className="font-medium">{index + 1}. {question.stem}</p>
                          <p className="text-sm text-muted-foreground">
                            Correct answer: {question.options[question.correct]}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </TabsContent>
              </Tabs>
              
              <div className="flex justify-end gap-2 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => setCreateQuizOpen(false)}
                  data-testid="button-cancel-quiz"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleCreateQuiz}
                  data-testid="button-submit-quiz-creation"
                >
                  Create Quiz
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Existing Quizzes */}
        <div className="grid gap-6">
          {mockQuizzes.map((quiz) => (
            <Card key={quiz.id} data-testid={`teacher-quiz-${quiz.id}`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">{quiz.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <BookOpen className="w-4 h-4" />
                        Physics
                      </div>
                      <div className="flex items-center gap-1">
                        <HelpCircle className="w-4 h-4" />
                        {quiz.questions.length} questions
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {quiz.timeLimit} minutes
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" data-testid={`button-edit-quiz-${quiz.id}`}>
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button variant="ghost" size="sm" data-testid={`button-results-quiz-${quiz.id}`}>
                      Results
                    </Button>
                    <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" data-testid={`button-delete-quiz-${quiz.id}`}>
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          
          {mockQuizzes.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <HelpCircle className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No Quizzes Created</h3>
                <p className="text-muted-foreground mb-4">
                  You haven't created any quizzes yet.
                </p>
                <Button onClick={() => setCreateQuizOpen(true)} data-testid="button-create-first-quiz">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Quiz
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AppShell>
  );
}
