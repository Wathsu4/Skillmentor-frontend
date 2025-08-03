// Type definitions for your Spring Boot backend entities

export interface Student {
  student_id?: number;
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  address: string;
  age: number;
}

export interface Mentor {
  mentor_id?: number;
  first_name: string;
  last_name: string;
  address: string;
  email: string;
  title: string;
  phone_number: string;
  profession: string;
  session_fee: number;
  subject: string;
  qualification: string;
}

export interface Classroom {
  class_room_id?: number;
  title: string;
  enrolled_student_count: number;
  mentor?: Mentor;
}

export interface Session {
  session_id?: number;
  student_id: number;
  class_room_id: number;
  mentor_id: number;
  session_datetime: string; // ISO format
  status: "PENDING" | "ACCEPTED" | "COMPLETED"; // matches SessionStatus enum
  payment_slip_url?: string;
  created_at?: string;
  updated_at?: string;
  student_notes?: string;
  admin_notes?: string;
  student_name?: string;
  class_room_name?: string;
  mentor_name?: string;
}

// API Response wrapper types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  status?: number;
}

// Form data types for creating entities
export interface CreateStudentRequest {
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  address: string;
  age: number;
}

export interface CreateMentorRequest {
  first_name: string;
  last_name: string;
  address: string;
  email: string;
  title: string;
  phone_number: string;
  profession: string;
  session_fee: number;
  subject: string;
  qualification: string;
}

export interface CreateClassroomRequest {
  title: string;
  enrolled_student_count: number;
}

export interface CreateSessionRequest {
  student_id: number;
  class_room_id: number;
  mentor_id: number;
  session_datetime: string;
  student_notes?: string;
}

// Filter types for GET requests
export interface StudentFilters {
  addresses?: string[];
  ages?: number[];
  firstNames?: string[];
}

export interface MentorFilters {
  addresses?: string[];
  professions?: string[];
  subjects?: string[];
}
