import axios from "axios";

// Get the API base URL from environment variables
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api/v1";

// Create a function to get authenticated axios instance
const createAuthenticatedClient = async (
  getToken: () => Promise<string | null>
) => {
  const token = await getToken();

  return axios.create({
    baseURL: API_BASE_URL,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    timeout: 10000,
  });
};

// Student-specific API functions
export const createStudentApi = (getToken: () => Promise<string | null>) => ({
  // Get mentor profile with classes and student counts
  getMentorProfile: async (mentorId: number) => {
    const client = await createAuthenticatedClient(getToken);
    return client.get(`/mentors/${mentorId}`);
  },

  // Get all available classrooms for student view
  getAllClassrooms: async () => {
    const client = await createAuthenticatedClient(getToken);
    return client.get("/academic/classrooms");
  },

  // Book a session
  bookSession: async (sessionData: {
    student_id: number;
    classroom_id: number;
    mentor_id: number;
    session_date: string;
    session_duration: number;
    payment_slip_url?: string;
  }) => {
    const client = await createAuthenticatedClient(getToken);
    return client.post("/academic/session", sessionData);
  },

  // Get student's booking history
  getStudentSessions: async (studentId: number) => {
    const client = await createAuthenticatedClient(getToken);
    return client.get(`/academic/sessions/student/${studentId}`);
  },
});
