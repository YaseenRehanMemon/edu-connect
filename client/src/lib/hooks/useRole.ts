import { useState } from "react";

export type Role = "admin" | "teacher" | "student";

export function useRole() {
  const [role, setRole] = useState<Role>("student");

  const switchRole = (newRole: Role) => {
    setRole(newRole);
  };

  return {
    role,
    switchRole,
    isAdmin: role === "admin",
    isTeacher: role === "teacher",
    isStudent: role === "student",
  };
}
