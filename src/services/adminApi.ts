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

// Admin-specific API functions that match your backend endpoints
export const createAdminApi = (getToken: () => Promise<string | null>) => ({
  // 1. Create Classes
  createClassroom: async (classData: {
    title: string;
    enrolled_student_count: number;
  }) => {
    const client = await createAuthenticatedClient(getToken);
    return client.post("/academic/classroom", classData);
  },

  // Get all classrooms
  getAllClassrooms: async () => {
    const client = await createAuthenticatedClient(getToken);
    return client.get("/academic/classrooms");
  },
  // 2. Create Mentors
  createMentor: async (mentorData: {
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
  }) => {
    const client = await createAuthenticatedClient(getToken);
    return client.post("/academic/mentor", mentorData);
  },

  // Get all mentors
  getAllMentors: async () => {
    const client = await createAuthenticatedClient(getToken);
    return client.get("/academic/mentors");
  },

  // 3. Session Management
  getAllSessions: async (filters?: { status?: string }) => {
    const client = await createAuthenticatedClient(getToken);
    return client.get("/academic/sessions", { params: filters });
  },

  getPendingSessions: async () => {
    const client = await createAuthenticatedClient(getToken);
    return client.get("/academic/sessions", { params: { status: "PENDING" } });
  },

  // 4. Update Session Status
  updateSessionStatus: async (sessionData: {
    session_id: number;
    status: string;
    admin_notes?: string;
    updated_at?: string;
  }) => {
    const client = await createAuthenticatedClient(getToken);
    return client.put("/academic/session", sessionData);
  },

  // 5. Student Management
  getAllStudents: async () => {
    const client = await createAuthenticatedClient(getToken);
    return client.get("/academic/students");
  },
});
