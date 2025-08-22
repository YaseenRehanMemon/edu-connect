import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/app-shell/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/lib/api";
import { useAppStore } from "@/lib/store/useAppStore";
import { useRole } from "@/lib/hooks/useRole";
import { Calendar, Clock } from "lucide-react";

const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function Timetable() {
  const { selectedClass } = useAppStore();
  const { role, isAdmin, isTeacher } = useRole();
  
  const { data: timetableSlots, isLoading } = useQuery({
    queryKey: ["/api/timetable", selectedClass],
    queryFn: () => api.getTimetable(selectedClass),
  });

  if (isLoading) {
    return (
      <AppShell title="Timetable" subtitle="View and manage class schedules">
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <Skeleton className="h-8 w-full mb-4" />
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-16 w-full mb-3" />
              ))}
            </CardContent>
          </Card>
        </div>
      </AppShell>
    );
  }

  // Group slots by day
  const slotsByDay = (timetableSlots || []).reduce((acc, slot) => {
    if (!acc[slot.day]) acc[slot.day] = [];
    acc[slot.day].push(slot);
    return acc;
  }, {} as Record<number, Array<NonNullable<typeof timetableSlots>[number]>>);

  // Sort slots by start time within each day
  Object.keys(slotsByDay).forEach(day => {
    const daySlots = slotsByDay[parseInt(day)];
    if (daySlots) {
      daySlots.sort((a, b) => a.startTime.localeCompare(b.startTime));
    }
  });

  return (
    <AppShell title="Timetable" subtitle="View and manage class schedules">
      <div className="space-y-6">
        {/* Header Actions */}
        {(isAdmin || isTeacher) && (
          <div className="flex justify-end">
            <Button data-testid="button-add-slot">
              Add Time Slot
            </Button>
          </div>
        )}

        {/* Weekly Timetable */}
        <div className="grid gap-6">
          {Object.keys(slotsByDay).map(dayKey => {
            const dayNum = parseInt(dayKey);
            const dayName = daysOfWeek[dayNum];
            const daySlots = slotsByDay[dayNum];

            return (
              <Card key={dayNum}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    {dayName}
                    <Badge variant="secondary" className="ml-2">
                      {daySlots?.length || 0} classes
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {daySlots && daySlots.length > 0 ? (
                    daySlots.map((slot) => (
                      <div
                        key={slot.id}
                        className="flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
                        data-testid={`timetable-slot-${slot.id}`}
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2 text-sm font-medium">
                            <Clock className="w-4 h-4" />
                            <span>{slot.startTime} - {slot.endTime}</span>
                          </div>
                          
                          <div className="w-px h-8 bg-border" />
                          
                          <div>
                            <p className="font-semibold">Physics</p>
                            <p className="text-sm text-muted-foreground">
                              Room {slot.room} • Teacher Name
                            </p>
                          </div>
                        </div>
                        
                        {(isAdmin || isTeacher) && (
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" data-testid={`button-edit-${slot.id}`}>
                              Edit
                            </Button>
                            <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" data-testid={`button-delete-${slot.id}`}>
                              Delete
                            </Button>
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Calendar className="w-12 h-12 mx-auto mb-2" />
                      <p>No classes scheduled for {dayName}</p>
                      {(isAdmin || isTeacher) && (
                        <Button variant="link" className="mt-2" data-testid={`button-add-class-${dayName}`}>
                          Add Class
                        </Button>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Empty state for no timetable data */}
        {(!timetableSlots || timetableSlots.length === 0) && (
          <Card>
            <CardContent className="text-center py-12">
              <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">No Timetable Available</h3>
              <p className="text-muted-foreground mb-4">
                No classes have been scheduled yet.
              </p>
              {(isAdmin || isTeacher) && (
                <Button data-testid="button-create-timetable">
                  Create Timetable
                </Button>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
