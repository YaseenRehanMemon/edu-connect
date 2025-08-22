import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

// Import pages
import Dashboard from "@/pages/Dashboard";
import Timetable from "@/pages/Timetable";
import Attendance from "@/pages/Attendance";
import Notes from "@/pages/Notes";
import Assignments from "@/pages/Assignments";
import Exams from "@/pages/Exams";
import Notifications from "@/pages/Notifications";
import Quizzes from "@/pages/Quizzes";
import Analytics from "@/pages/Analytics";
import Profile from "@/pages/Profile";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/timetable" component={Timetable} />
      <Route path="/attendance" component={Attendance} />
      <Route path="/notes" component={Notes} />
      <Route path="/assignments" component={Assignments} />
      <Route path="/exams" component={Exams} />
      <Route path="/notifications" component={Notifications} />
      <Route path="/quizzes" component={Quizzes} />
      <Route path="/analytics" component={Analytics} />
      <Route path="/profile" component={Profile} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="system" storageKey="college-theme">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
