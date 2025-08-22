import { useState } from "react";
import { AppShell } from "@/components/app-shell/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import {
  Bell,
  Smartphone,
  MessageSquare,
  Phone,
  Clock,
  Settings,
  TestTube,
  Calendar,
  CheckCircle,
  XCircle,
} from "lucide-react";

export default function Notifications() {
  const { toast } = useToast();
  
  const [notificationSettings, setNotificationSettings] = useState({
    enabled: true,
    minutesBefore: 5,
    channels: {
      push: true,
      sms: false,
      call: false,
    },
  });

  const [pushPermission, setPushPermission] = useState<"granted" | "denied" | "default">("default");

  const handleToggleNotifications = (enabled: boolean) => {
    setNotificationSettings(prev => ({ ...prev, enabled }));
    toast({
      title: enabled ? "Notifications Enabled" : "Notifications Disabled",
      description: enabled ? "You will receive period reminders" : "Period reminders are disabled",
    });
  };

  const handleChannelToggle = (channel: keyof typeof notificationSettings.channels, enabled: boolean) => {
    setNotificationSettings(prev => ({
      ...prev,
      channels: { ...prev.channels, [channel]: enabled }
    }));
  };

  const handleMinutesChange = (minutes: number) => {
    if (minutes >= 1 && minutes <= 60) {
      setNotificationSettings(prev => ({ ...prev, minutesBefore: minutes }));
    }
  };

  const requestPushPermission = async () => {
    try {
      const permission = await Notification.requestPermission();
      setPushPermission(permission);
      
      if (permission === "granted") {
        toast({
          title: "Push Notifications Enabled",
          description: "You will now receive browser notifications.",
        });
      } else {
        toast({
          title: "Permission Denied",
          description: "Please enable notifications in your browser settings.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to request notification permission.",
        variant: "destructive",
      });
    }
  };

  const sendTestNotification = () => {
    if (pushPermission === "granted") {
      new Notification("Test Notification", {
        body: "Next Period: Physics – Room 12 (Teacher: Sir Ahmed)",
        icon: "/favicon.ico",
      });
      
      toast({
        title: "Test Notification Sent",
        description: "Check your browser notifications.",
      });
    } else {
      toast({
        title: "Permission Required",
        description: "Please enable push notifications first.",
        variant: "destructive",
      });
    }
  };

  // Mock today's schedule for preview
  const todaySchedule = [
    { time: "08:00-08:45", subject: "Physics", room: "12", teacher: "Sir Ahmed", willNotify: true },
    { time: "08:50-09:35", subject: "Chemistry", room: "14", teacher: "Madam Sara", willNotify: true },
    { time: "09:40-10:25", subject: "Mathematics", room: "15", teacher: "Sir Hassan", willNotify: true },
    { time: "10:30-11:15", subject: "English", room: "16", teacher: "Miss Fatima", willNotify: true },
  ];

  return (
    <AppShell title="Notifications" subtitle="Configure period reminders and notifications">
      <div className="space-y-6">
        {/* Main Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Reminder Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Master Toggle */}
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="enable-notifications" className="text-base font-medium">
                  Enable Period Reminders
                </Label>
                <p className="text-sm text-muted-foreground">
                  Get notified before each period starts
                </p>
              </div>
              <Switch
                id="enable-notifications"
                checked={notificationSettings.enabled}
                onCheckedChange={handleToggleNotifications}
                data-testid="switch-enable-notifications"
              />
            </div>

            <Separator />

            {/* Minutes Before */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Reminder Timing</Label>
              <div className="flex items-center gap-4">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">Notify me</span>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    min="1"
                    max="60"
                    value={notificationSettings.minutesBefore}
                    onChange={(e) => handleMinutesChange(parseInt(e.target.value) || 5)}
                    className="w-20"
                    disabled={!notificationSettings.enabled}
                    data-testid="input-minutes-before"
                  />
                  <span className="text-sm">minutes before each period</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Notification Channels */}
            <div className="space-y-4">
              <Label className="text-base font-medium">Notification Methods</Label>
              
              {/* Push Notifications */}
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium">Browser Push Notifications</p>
                    <p className="text-sm text-muted-foreground">
                      Get notifications in your browser
                    </p>
                    {pushPermission === "denied" && (
                      <p className="text-sm text-destructive">Permission denied - enable in browser settings</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {pushPermission === "granted" ? (
                    <Badge variant="default" className="mr-2">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Enabled
                    </Badge>
                  ) : pushPermission === "denied" ? (
                    <Badge variant="destructive" className="mr-2">
                      <XCircle className="w-3 h-3 mr-1" />
                      Blocked
                    </Badge>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={requestPushPermission}
                      className="mr-2"
                      data-testid="button-enable-push"
                    >
                      Enable
                    </Button>
                  )}
                  <Switch
                    checked={notificationSettings.channels.push && pushPermission === "granted"}
                    onCheckedChange={(checked) => handleChannelToggle("push", checked)}
                    disabled={!notificationSettings.enabled || pushPermission !== "granted"}
                    data-testid="switch-push-notifications"
                  />
                </div>
              </div>

              {/* SMS Notifications */}
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium">SMS Notifications</p>
                    <p className="text-sm text-muted-foreground">
                      Receive text messages on your phone
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="mr-2">Coming Soon</Badge>
                  <Switch
                    checked={notificationSettings.channels.sms}
                    onCheckedChange={(checked) => handleChannelToggle("sms", checked)}
                    disabled={true}
                    data-testid="switch-sms-notifications"
                  />
                </div>
              </div>

              {/* Call Notifications */}
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-orange-600" />
                  <div>
                    <p className="font-medium">Voice Call Reminders</p>
                    <p className="text-sm text-muted-foreground">
                      Get automated voice call reminders
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="mr-2">Coming Soon</Badge>
                  <Switch
                    checked={notificationSettings.channels.call}
                    onCheckedChange={(checked) => handleChannelToggle("call", checked)}
                    disabled={true}
                    data-testid="switch-call-notifications"
                  />
                </div>
              </div>
            </div>

            {/* Test Notification */}
            <div className="pt-4 border-t">
              <Button
                variant="outline"
                onClick={sendTestNotification}
                disabled={!notificationSettings.enabled || pushPermission !== "granted"}
                data-testid="button-test-notification"
              >
                <TestTube className="w-4 h-4 mr-2" />
                Send Test Notification
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Today's Schedule Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Today's Schedule & Reminders
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Preview of when reminders will be sent today
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todaySchedule.map((period, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-muted rounded-lg"
                  data-testid={`schedule-period-${index}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex flex-col items-center">
                      <span className="text-sm font-medium">{period.time.split("-")[0]}</span>
                      <span className="text-xs text-muted-foreground">{period.time.split("-")[1]}</span>
                    </div>
                    <div className="w-px h-8 bg-border"></div>
                    <div>
                      <p className="font-medium">{period.subject}</p>
                      <p className="text-sm text-muted-foreground">
                        Room {period.room} • {period.teacher}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {notificationSettings.enabled && period.willNotify ? (
                      <Badge variant="default" className="text-xs">
                        <Bell className="w-3 h-3 mr-1" />
                        Reminder at {(() => {
                          const [startTime] = period.time.split("-");
                          const [hours, minutes] = startTime.split(":").map(Number);
                          const reminderTime = new Date();
                          reminderTime.setHours(hours, minutes - notificationSettings.minutesBefore);
                          return reminderTime.toLocaleTimeString("en-US", { 
                            hour: "2-digit", 
                            minute: "2-digit",
                            hour12: false 
                          });
                        })()}
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="text-xs">
                        No Reminder
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            {!notificationSettings.enabled && (
              <div className="text-center py-6 text-muted-foreground">
                <Bell className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Enable notifications to see reminder schedule</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
