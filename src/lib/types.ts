// Import backend-aligned types
export * from "../types/api";
export {
  statusOptions,
  getStatusColor,
  getStatusBadgeVariant,
  getStatusLabel,
  getStatusDescription,
} from "../utils/status";

// Core entities for the tutoring platform
export interface Classroom {
  id: string;
  name: string;
  subject: string;
  description: string;
  imageUrl: string;
  mentors: Mentor[];
  isActive: boolean;
  createdAt: string;
}

export interface Mentor {
  id: string;
  name: string;
  email: string;
  imageUrl: string;
  bio: string;
  experience: string;
  specialization: string; // Add specialization field
  qualifications: string[];
  assignedClasses: string[]; // classroom IDs
  isActive: boolean;
  createdAt: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  registeredAt: string;
}

export interface Session {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  classroomId: string;
  classroomName: string;
  mentorId: string;
  mentorName: string;
  scheduledDate: string;
  scheduledTime: string;
  description?: string;
  bankSlipUrl?: string;
  status: "PENDING" | "ACCEPTED" | "COMPLETED"; // MVP status lifecycle only
  createdAt: string;
  updatedAt: string;
}

// Use SessionStatus from utils/status.ts instead of redefining

export interface BookingFormData {
  studentId: string;
  classroomId: string;
  mentorId: string;
  preferredDate: string;
  preferredTime: string;
  description?: string;
}

// Legacy types for compatibility
export interface Course {
  id: string;
  courseTitle: string;
  mentorName: string;
  mentorImageUrl: string;
  status: "pending" | "accepted" | "completed" | "cancelled";
  nextSession: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  sessions: Session[];
  enrolledCourses: Course[];
}

// Legacy frontend types for backward compatibility (can be phased out gradually)
