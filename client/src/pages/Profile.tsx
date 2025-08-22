import { useState } from "react";
import { AppShell } from "@/components/app-shell/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useRole } from "@/lib/hooks/useRole";
import { useTheme } from "@/components/theme/ThemeProvider";
import { useToast } from "@/hooks/use-toast";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  BookOpen,
  Users,
  Settings,
  Bell,
  Moon,
  Sun,
  Save,
  Edit,
  Upload,
} from "lucide-react";

export default function Profile() {
  const { role, switchRole } = useRole();
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "Ahmad Ali",
    email: "ahmad.ali@college.edu.pk",
    phone: "+92-300-1234567",
    address: "Karachi, Pakistan",
    dateOfBirth: "2006-05-15",
    rollNo: "09-001",
    class: "9th A",
    subjects: ["Physics", "Chemistry", "Mathematics", "English", "Biology"],
    joiningDate: "2023-08-01",
  });

  const [preferences, setPreferences] = useState({
    notifications: true,
    emailDigest: true,
    darkMode: theme === "dark",
    language: "English",
    timezone: "Asia/Karachi",
  });

  const handleSaveProfile = () => {
    toast({
      title: "Profile Updated",
      description: "Your profile information has been saved successfully.",
    });
    setIsEditing(false);
  };

  const handlePreferenceChange = (key: string, value: boolean | string) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
    
    if (key === "darkMode") {
      setTheme(value ? "dark" : "light");
    }
    
    toast({
      title: "Preference Updated",
      description: `${key} has been ${typeof value === "boolean" ? (value ? "enabled" : "disabled") : "updated"}.`,
    });
  };

  const handleRoleChange = (newRole: "admin" | "teacher" | "student") => {
    switchRole(newRole);
    toast({
      title: "Role Switched",
      description: `You are now viewing as ${newRole}.`,
    });
  };

  return (
    <AppShell title="Profile" subtitle="Manage your account and preferences">
      <div className="space-y-6">
        {/* Profile Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start gap-6">
              <div className="relative">
                <Avatar className="w-24 h-24">
                  <AvatarImage src="" alt={profileData.name} />
                  <AvatarFallback className="text-lg">
                    {profileData.name.split(" ").map(n => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <Button
                  size="sm"
                  variant="outline"
                  className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0"
                  data-testid="button-upload-avatar"
                >
                  <Upload className="w-3 h-3" />
                </Button>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-2xl font-bold">{profileData.name}</h2>
                  <Badge variant="secondary" className="capitalize">
                    {role}
                  </Badge>
                </div>
                <p className="text-muted-foreground mb-4">{profileData.email}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  {role === "student" && (
                    <>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <span>Roll No: {profileData.rollNo}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-muted-foreground" />
                        <span>Class: {profileData.class}</span>
                      </div>
                    </>
                  )}
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span>Joined: {new Date(profileData.joiningDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <Button
                variant="outline"
                onClick={() => setIsEditing(!isEditing)}
                data-testid="button-edit-profile"
              >
                <Edit className="w-4 h-4 mr-2" />
                {isEditing ? "Cancel" : "Edit Profile"}
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={profileData.name}
                  onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                  disabled={!isEditing}
                  data-testid="input-name"
                />
              </div>

              <div>
                <Label htmlFor="email">Email Address</Label>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                    disabled={!isEditing}
                    data-testid="input-email"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <Input
                    id="phone"
                    value={profileData.phone}
                    onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                    disabled={!isEditing}
                    data-testid="input-phone"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="address">Address</Label>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <Input
                    id="address"
                    value={profileData.address}
                    onChange={(e) => setProfileData(prev => ({ ...prev, address: e.target.value }))}
                    disabled={!isEditing}
                    data-testid="input-address"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="dob">Date of Birth</Label>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <Input
                    id="dob"
                    type="date"
                    value={profileData.dateOfBirth}
                    onChange={(e) => setProfileData(prev => ({ ...prev, dateOfBirth: e.target.value }))}
                    disabled={!isEditing}
                    data-testid="input-date-of-birth"
                  />
                </div>
              </div>

              {isEditing && (
                <Button onClick={handleSaveProfile} className="w-full" data-testid="button-save-profile">
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Preferences & Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Preferences & Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Theme Settings */}
              <div>
                <h4 className="font-medium mb-3">Appearance</h4>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {preferences.darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                    <span className="text-sm">Dark Mode</span>
                  </div>
                  <Switch
                    checked={preferences.darkMode}
                    onCheckedChange={(checked) => handlePreferenceChange("darkMode", checked)}
                    data-testid="switch-dark-mode"
                  />
                </div>
              </div>

              <Separator />

              {/* Notification Settings */}
              <div>
                <h4 className="font-medium mb-3">Notifications</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4" />
                      <span className="text-sm">Push Notifications</span>
                    </div>
                    <Switch
                      checked={preferences.notifications}
                      onCheckedChange={(checked) => handlePreferenceChange("notifications", checked)}
                      data-testid="switch-notifications"
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      <span className="text-sm">Email Digest</span>
                    </div>
                    <Switch
                      checked={preferences.emailDigest}
                      onCheckedChange={(checked) => handlePreferenceChange("emailDigest", checked)}
                      data-testid="switch-email-digest"
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Localization */}
              <div>
                <h4 className="font-medium mb-3">Localization</h4>
                <div className="space-y-3">
                  <div>
                    <Label htmlFor="language" className="text-sm">Language</Label>
                    <select
                      id="language"
                      value={preferences.language}
                      onChange={(e) => handlePreferenceChange("language", e.target.value)}
                      className="w-full p-2 border rounded-md bg-background"
                      data-testid="select-language"
                    >
                      <option value="English">English</option>
                      <option value="Urdu">Urdu</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="timezone" className="text-sm">Timezone</Label>
                    <select
                      id="timezone"
                      value={preferences.timezone}
                      onChange={(e) => handlePreferenceChange("timezone", e.target.value)}
                      className="w-full p-2 border rounded-md bg-background"
                      data-testid="select-timezone"
                    >
                      <option value="Asia/Karachi">Asia/Karachi (PKT)</option>
                      <option value="UTC">UTC</option>
                    </select>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Demo Role Switcher */}
              <div>
                <h4 className="font-medium mb-3">Demo Role (Development)</h4>
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">
                    Switch between roles to see different views
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant={role === "student" ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleRoleChange("student")}
                      data-testid="button-role-student"
                    >
                      Student
                    </Button>
                    <Button
                      variant={role === "teacher" ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleRoleChange("teacher")}
                      data-testid="button-role-teacher"
                    >
                      Teacher
                    </Button>
                    <Button
                      variant={role === "admin" ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleRoleChange("admin")}
                      data-testid="button-role-admin"
                    >
                      Admin
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Academic Information (Student View) */}
        {role === "student" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Academic Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Class Information</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Class:</span> {profileData.class}</p>
                    <p><span className="font-medium">Roll Number:</span> {profileData.rollNo}</p>
                    <p><span className="font-medium">Academic Year:</span> 2023-2024</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-3">Subjects</h4>
                  <div className="flex flex-wrap gap-2">
                    {profileData.subjects.map((subject) => (
                      <Badge key={subject} variant="outline">
                        {subject}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
