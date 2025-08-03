import { Classroom, Mentor, Session } from "./types";

// Mock Mentors
export const MOCK_MENTORS: Mentor[] = [
  {
    id: "mentor-1",
    name: "Dr. Samantha Chen",
    email: "samantha.chen@skillmentor.com",
    imageUrl: "/src/assets/mentor-1.webp",
    bio: "Ph.D. in Physics with 8 years of A/L teaching experience",
    experience: "8 years",
    specialization: "Physics & Advanced Mathematics",
    qualifications: ["Ph.D. Physics", "Advanced Level Teaching Certificate"],
    assignedClasses: ["class-1", "class-4"],
    isActive: true,
    createdAt: "2024-01-15T00:00:00Z",
  },
  {
    id: "mentor-2",
    name: "Prof. Michael Rodriguez",
    email: "michael.rodriguez@skillmentor.com",
    imageUrl: "/src/assets/mentor-2.webp",
    bio: "Chemistry professor specializing in organic and inorganic chemistry",
    experience: "12 years",
    specialization: "Organic & Inorganic Chemistry",
    qualifications: ["M.Sc. Chemistry", "Teaching Diploma"],
    assignedClasses: ["class-2"],
    isActive: true,
    createdAt: "2024-01-20T00:00:00Z",
  },
  {
    id: "mentor-3",
    name: "Dr. Aisha Patel",
    email: "aisha.patel@skillmentor.com",
    imageUrl: "/src/assets/mentor-3.webp",
    bio: "Mathematics expert with focus on calculus and algebra",
    experience: "10 years",
    specialization: "Calculus & Algebra",
    qualifications: ["Ph.D. Mathematics", "Advanced Teaching Certificate"],
    assignedClasses: ["class-3"],
    isActive: true,
    createdAt: "2024-02-01T00:00:00Z",
  },
  {
    id: "mentor-4",
    name: "Mr. James Thompson",
    email: "james.thompson@skillmentor.com",
    imageUrl: "/src/assets/mentor-4.webp",
    bio: "Biology specialist with extensive knowledge in molecular biology",
    experience: "6 years",
    specialization: "Molecular Biology",
    qualifications: ["M.Sc. Biology", "Secondary Education Certificate"],
    assignedClasses: ["class-5"],
    isActive: true,
    createdAt: "2024-02-10T00:00:00Z",
  },
  {
    id: "mentor-5",
    name: "Dr. Sarah Johnson",
    email: "sarah.johnson@skillmentor.com",
    imageUrl: "/src/assets/mentor-5.webp",
    bio: "Economics and Business Studies expert",
    experience: "9 years",
    specialization: "Economics & Business Studies",
    qualifications: ["Ph.D. Economics", "Business Studies Certification"],
    assignedClasses: ["class-6"],
    isActive: true,
    createdAt: "2024-02-15T00:00:00Z",
  },
];

// Mock Classrooms
export const MOCK_CLASSROOMS: Classroom[] = [
  {
    id: "class-1",
    name: "A/L Physics",
    subject: "Physics",
    description:
      "Advanced Level Physics covering mechanics, waves, electricity, and modern physics. Perfect preparation for university entrance.",
    imageUrl: "/src/assets/aws-certified-1.webp",
    mentors: MOCK_MENTORS.filter((m) => m.assignedClasses.includes("class-1")),
    isActive: true,
    createdAt: "2024-01-15T00:00:00Z",
  },
  {
    id: "class-2",
    name: "A/L Chemistry",
    subject: "Chemistry",
    description:
      "Comprehensive chemistry course covering organic, inorganic, and physical chemistry topics for A/L students.",
    imageUrl: "/src/assets/aws-certified-2.webp",
    mentors: MOCK_MENTORS.filter((m) => m.assignedClasses.includes("class-2")),
    isActive: true,
    createdAt: "2024-01-20T00:00:00Z",
  },
  {
    id: "class-3",
    name: "A/L Mathematics",
    subject: "Mathematics",
    description:
      "Advanced mathematics including calculus, algebra, coordinate geometry, and statistics.",
    imageUrl: "/src/assets/aws-certified-3.webp",
    mentors: MOCK_MENTORS.filter((m) => m.assignedClasses.includes("class-3")),
    isActive: true,
    createdAt: "2024-02-01T00:00:00Z",
  },
  {
    id: "class-4",
    name: "A/L Combined Mathematics",
    subject: "Mathematics",
    description:
      "Pure mathematics and applied mathematics for A/L students preparing for engineering programs.",
    imageUrl: "/src/assets/microsoft-certified-1.webp",
    mentors: MOCK_MENTORS.filter((m) => m.assignedClasses.includes("class-4")),
    isActive: true,
    createdAt: "2024-02-05T00:00:00Z",
  },
  {
    id: "class-5",
    name: "A/L Biology",
    subject: "Biology",
    description:
      "Life sciences covering molecular biology, genetics, ecology, and human biology for medical school preparation.",
    imageUrl: "/src/assets/microsoft-certified-2.webp",
    mentors: MOCK_MENTORS.filter((m) => m.assignedClasses.includes("class-5")),
    isActive: true,
    createdAt: "2024-02-10T00:00:00Z",
  },
  {
    id: "class-6",
    name: "A/L Economics",
    subject: "Economics",
    description:
      "Economic principles, market analysis, and business studies for commerce stream students.",
    imageUrl: "/src/assets/microsoft-certified-3.webp",
    mentors: MOCK_MENTORS.filter((m) => m.assignedClasses.includes("class-6")),
    isActive: true,
    createdAt: "2024-02-15T00:00:00Z",
  },
];

// Mock Sessions for student dashboard
export const MOCK_SESSIONS: Session[] = [
  {
    id: "session-1",
    studentId: "student-1",
    studentName: "John Doe",
    studentEmail: "john.doe@email.com",
    classroomId: "class-1",
    classroomName: "A/L Physics",
    mentorId: "mentor-1",
    mentorName: "Dr. Samantha Chen",
    scheduledDate: "2024-08-15",
    scheduledTime: "14:00",
    description: "Looking forward to the mechanics chapter review",
    bankSlipUrl: "/uploads/bank-slip-1.jpg",
    status: "PENDING", // Student submitted, waiting for admin approval
    createdAt: "2024-08-01T10:00:00Z",
    updatedAt: "2024-08-01T10:00:00Z",
  },
  {
    id: "session-2",
    studentId: "student-1",
    studentName: "John Doe",
    studentEmail: "john.doe@email.com",
    classroomId: "class-2",
    classroomName: "A/L Chemistry",
    mentorId: "mentor-2",
    mentorName: "Prof. Michael Rodriguez",
    scheduledDate: "2024-08-10",
    scheduledTime: "16:00",
    description: "Organic chemistry focus session",
    bankSlipUrl: "/uploads/bank-slip-2.jpg",
    status: "ACCEPTED", // Admin approved, session scheduled
    createdAt: "2024-07-25T09:00:00Z",
    updatedAt: "2024-07-26T11:00:00Z",
  },
  {
    id: "session-3",
    studentId: "student-1",
    studentName: "John Doe",
    studentEmail: "john.doe@email.com",
    classroomId: "class-3",
    classroomName: "A/L Mathematics",
    mentorId: "mentor-3",
    mentorName: "Dr. Aisha Patel",
    scheduledDate: "2024-07-20",
    scheduledTime: "10:00",
    description: "Calculus applications review",
    bankSlipUrl: "/uploads/bank-slip-3.jpg",
    status: "COMPLETED", // Session delivered, admin marked complete
    createdAt: "2024-07-15T14:00:00Z",
    updatedAt: "2024-07-21T10:30:00Z",
  },
];

// Legacy exports for compatibility with existing components
export const MOCK_MENTORS_LEGACY = MOCK_MENTORS.map((mentor) => ({
  id: mentor.id,
  courseTitle: mentor.assignedClasses[0] || "General Tutoring",
  description: mentor.bio,
  mentorName: mentor.name,
  mentorImageUrl: mentor.imageUrl,
  mentorCompany: "SkillMentor Platform",
  courseImageUrl: mentor.imageUrl,
  startYear: new Date(mentor.createdAt).getFullYear().toString(),
  positiveReviews: Math.floor(Math.random() * 20) + 80, // 80-100%
  enrollments: Math.floor(Math.random() * 50) + 10, // 10-60 students
  isCertified: true,
}));
