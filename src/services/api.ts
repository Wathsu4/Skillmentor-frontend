import axios from "axios";

// Get the API base URL from environment variables
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api/v1";

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Request interceptor to add authentication token if available
apiClient.interceptors.request.use(
  (config) => {
    // If you're using Clerk or another auth system, add token here
    // const token = getAuthToken(); // Replace with your auth token retrieval
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for global error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Student API functions
export const studentApi = {
  createStudent: (studentData: {
    first_name: string;
    last_name: string;
    email: string;
    phone_number: string;
    address: string;
    age: number;
  }) => apiClient.post("/academic/student", studentData),

  getAllStudents: (filters?: {
    addresses?: string[];
    ages?: number[];
    firstNames?: string[];
  }) => apiClient.get("/academic/students", { params: filters }),

  getStudentById: (id: number) => apiClient.get(`/academic/student/${id}`),

  updateStudent: (studentData: {
    student_id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone_number: string;
    address: string;
    age: number;
  }) => apiClient.put("/academic/student", studentData),

  deleteStudent: (id: number) => apiClient.delete(`/academic/student/${id}`),
};

// Mentor API functions
export const mentorApi = {
  createMentor: (mentorData: {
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
  }) => apiClient.post("/academic/mentor", mentorData),

  getAllMentors: (filters?: {
    addresses?: string[];
    professions?: string[];
    subjects?: string[];
  }) => apiClient.get("/academic/mentors", { params: filters }),

  getMentorById: (id: number) => apiClient.get(`/academic/mentor/${id}`),
  updateMentor: (mentorData: {
    mentor_id: number;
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
  }) => apiClient.put("/academic/mentor", mentorData),

  deleteMentor: (id: number) => apiClient.delete(`/academic/mentor/${id}`),
};

// Classroom API functions
export const classroomApi = {
  createClassroom: (classroomData: {
    title: string;
    enrolled_student_count: number;
  }) => apiClient.post("/academic/classroom", classroomData),

  getAllClassrooms: () => apiClient.get("/academic/classrooms"),

  getClassroomById: (id: number) => apiClient.get(`/academic/classroom/${id}`),

  updateClassroom: (classroomData: {
    class_room_id: number;
    title: string;
    enrolled_student_count: number;
  }) => apiClient.put("/academic/classroom", classroomData),

  deleteClassroom: (id: number) =>
    apiClient.delete(`/academic/classroom/${id}`),
};

// Session API functions
export const sessionApi = {
  createSession: (sessionData: {
    student_id: number;
    class_room_id: number;
    mentor_id: number;
    session_datetime: string; // ISO string format
    student_notes?: string;
  }) => apiClient.post("/academic/session", sessionData),

  getAllSessions: () => apiClient.get("/academic/sessions"),

  getSessionById: (id: number) => apiClient.get(`/academic/session/${id}`),
  updateSession: (sessionData: {
    session_id: number;
    student_id: number;
    class_room_id: number;
    mentor_id: number;
    session_datetime: string;
    student_notes?: string;
    status?: "PENDING" | "ACCEPTED" | "COMPLETED";
    admin_notes?: string;
  }) => apiClient.put("/academic/session", sessionData),

  deleteSession: (id: number) => apiClient.delete(`/academic/session/${id}`),

  uploadPaymentSlip: (sessionId: number, file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    return apiClient.post(`/academic/session/${sessionId}/payment`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
};

export default apiClient;
