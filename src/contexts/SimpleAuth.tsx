import { createContext, useContext, useState, useEffect } from "react";

// Auth API configuration
const API_BASE_URL = "http://localhost:8080/api";

// Types
interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: string;
  };
}

interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface LoginRequest {
  email: string;
  password: string;
}

// Mock users for development/testing
interface MockUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: string;
}

const MOCK_USERS: MockUser[] = [
  {
    id: "1",
    firstName: "John",
    lastName: "Student",
    email: "student@skillmentor.com",
    password: "student123",
    role: "STUDENT",
  },
  {
    id: "2",
    firstName: "Jane",
    lastName: "Doe",
    email: "jane@example.com",
    password: "password123",
    role: "STUDENT",
  },
  {
    id: "3",
    firstName: "Admin",
    lastName: "User",
    email: "admin@skillmentor.com",
    password: "admin123",
    role: "ADMIN",
  },
];

// Helper functions for localStorage
const getStoredUsers = (): MockUser[] => {
  const stored = localStorage.getItem("mock_users");
  return stored ? JSON.parse(stored) : [...MOCK_USERS];
};

const saveStoredUsers = (users: MockUser[]) => {
  localStorage.setItem("mock_users", JSON.stringify(users));
};

// Auth API functions (inline to avoid import issues)
const authFunctions = {
  async makeRequest(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<{
    token?: string;
    user?: {
      id: string;
      firstName: string;
      lastName: string;
      email: string;
      role: string;
    };
    message?: string;
  }> {
    const url = `${API_BASE_URL}${endpoint}`;

    const defaultHeaders = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers: defaultHeaders,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || `HTTP error! status: ${response.status}`
        );
      }

      return data;
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error("Network error occurred");
    }
  },

  async login(credentials: LoginRequest): Promise<AuthResponse> {
    console.log("🌐 Attempting login to backend...");

    try {
      const response = await this.makeRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify(credentials),
      });

      console.log("🌐 Backend login successful");
      return {
        success: true,
        message: "Login successful",
        token: response.token,
        user: response.user,
      };
    } catch (error) {
      console.warn("🌐 Backend unavailable, using mock authentication:", error);

      const users = getStoredUsers();
      const user = users.find(
        (u) =>
          u.email.toLowerCase() === credentials.email.toLowerCase() &&
          u.password === credentials.password
      );

      if (user) {
        const mockToken = `mock_token_${user.id}_${Date.now()}`;
        console.log("🌐 Mock login successful for:", user.email);

        return {
          success: true,
          message: "Login successful (Mock Mode)",
          token: mockToken,
          user: {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            role: user.role,
          },
        };
      }

      return {
        success: false,
        message: "Invalid email or password",
      };
    }
  },
  async register(userData: RegisterRequest): Promise<AuthResponse> {
    console.log("🌐 Attempting registration to backend...");
    console.log("🌐 Registration data:", userData);

    try {
      if (userData.password !== userData.confirmPassword) {
        console.log("❌ Password mismatch");
        return {
          success: false,
          message: "Passwords do not match",
        };
      }

      const response = await this.makeRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          firstName: userData.firstName,
          lastName: userData.lastName,
          email: userData.email,
          password: userData.password,
        }),
      });

      console.log("🌐 Backend registration successful");
      return {
        success: true,
        message: "Registration successful",
        token: response.token,
        user: response.user,
      };
    } catch (error) {
      console.warn("🌐 Backend unavailable, using mock registration:", error);

      const users = getStoredUsers();
      console.log("🌐 Current stored users:", users);

      const existingUser = users.find(
        (u) => u.email.toLowerCase() === userData.email.toLowerCase()
      );

      if (existingUser) {
        console.log("❌ Email already exists:", userData.email);
        return {
          success: false,
          message: "Email already registered",
        };
      }

      const newUser: MockUser = {
        id: `user_${Date.now()}`,
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        password: userData.password,
        role: "STUDENT",
      };

      users.push(newUser);
      saveStoredUsers(users);
      console.log("🌐 New user created:", newUser);

      const mockToken = `mock_token_${newUser.id}_${Date.now()}`;
      console.log("🌐 Mock registration successful for:", newUser.email);

      return {
        success: true,
        message: "Registration successful (Mock Mode)",
        token: mockToken,
        user: {
          id: newUser.id,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          email: newUser.email,
          role: newUser.role,
        },
      };
    }
  },

  async validateToken(token: string): Promise<AuthResponse> {
    console.log("🌐 Validating token...");

    try {
      const response = await this.makeRequest("/auth/validate", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("🌐 Backend token validation successful");
      return {
        success: true,
        message: "Token valid",
        user: response.user,
      };
    } catch {
      console.warn("🌐 Backend unavailable, using mock token validation");

      if (token.startsWith("mock_token_")) {
        const tokenParts = token.split("_");
        const userId = tokenParts[2];
        const users = getStoredUsers();
        const user = users.find((u) => u.id === userId);

        if (user) {
          console.log("🌐 Mock token validation successful for:", user.email);
          return {
            success: true,
            message: "Token valid (Mock Mode)",
            user: {
              id: user.id,
              firstName: user.firstName,
              lastName: user.lastName,
              email: user.email,
              role: user.role,
            },
          };
        }
      }

      return {
        success: false,
        message: "Invalid token",
      };
    }
  },

  async logout(): Promise<void> {
    localStorage.removeItem("auth_token");
    sessionStorage.removeItem("auth_token");
  },
};

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  name?: string; // For backward compatibility
  emailAddresses?: { emailAddress: string }[];
}

interface SimpleAuthContextType {
  user: User | null;
  isLoaded: boolean;
  isAdmin: boolean;
  isStudent: boolean;
  signOut: () => Promise<void>;
  getToken: () => Promise<string | null>;
  signInAsAdmin?: () => void;
  signInAsStudent?: ((token: string, userData: User) => void) | (() => void);
  signInWithBackend?: (
    email: string,
    password: string
  ) => Promise<AuthResponse>;
  registerWithBackend?: (userData: RegisterRequest) => Promise<AuthResponse>;
  isFallbackMode?: boolean;
}

const SimpleAuthContext = createContext<SimpleAuthContextType | undefined>(
  undefined
);

export function SimpleAuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isStudent, setIsStudent] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Check for existing token on app load
  useEffect(() => {
    const checkExistingAuth = async () => {
      const token = localStorage.getItem("auth_token");
      if (token) {
        try {
          const result = await authFunctions.validateToken(token);
          if (result.success && result.user) {
            const userWithName = {
              ...result.user,
              name: `${result.user.firstName} ${result.user.lastName}`,
            };
            setUser(userWithName);
            setIsStudent(result.user.role === "STUDENT");
            setIsAdmin(result.user.role === "ADMIN");
          } else {
            localStorage.removeItem("auth_token");
          }
        } catch {
          localStorage.removeItem("auth_token");
        }
      }
      setIsLoaded(true);
    };

    checkExistingAuth();
  }, []);
  const signInAsAdmin = () => {
    const adminUser: User = {
      id: "demo-admin",
      firstName: "Demo",
      lastName: "Admin",
      email: "admin@demo.com",
      role: "ADMIN",
      name: "Demo Admin",
      emailAddresses: [{ emailAddress: "admin@demo.com" }],
    };
    setUser(adminUser);
    setIsAdmin(true);
    setIsStudent(false);
  };
  const signInAsStudent = (token?: string, userData?: User) => {
    if (token && userData) {
      // Backend authentication with token
      localStorage.setItem("auth_token", token);
      setUser({
        ...userData,
        name: `${userData.firstName} ${userData.lastName}`,
      });
      setIsAdmin(false);
      setIsStudent(true);
    } else {
      // Simple demo authentication for backward compatibility
      const studentUser: User = {
        id: "demo-student",
        firstName: "Demo",
        lastName: "Student",
        email: "student@demo.com",
        role: "STUDENT",
        name: "Demo Student",
        emailAddresses: [{ emailAddress: "student@demo.com" }],
      };
      setUser(studentUser);
      setIsAdmin(false);
      setIsStudent(true);
    }
  };
  const signInWithBackend = async (
    email: string,
    password: string
  ): Promise<AuthResponse> => {
    console.log("🔐 Attempting login with backend:", { email });
    try {
      const result = await authFunctions.login({ email, password });
      console.log("🔐 Backend login result:", result);

      if (result.success && result.token && result.user) {
        localStorage.setItem("auth_token", result.token);
        const userWithName = {
          ...result.user,
          name: `${result.user.firstName} ${result.user.lastName}`,
        };
        console.log("🔐 Setting user:", userWithName);
        setUser(userWithName);
        setIsAdmin(result.user.role === "ADMIN");
        setIsStudent(result.user.role === "STUDENT");
      }

      return result;
    } catch (error) {
      console.error("🔐 Login error:", error);
      return {
        success: false,
        message: "Login failed. Please try again.",
      };
    }
  };
  const registerWithBackend = async (
    userData: RegisterRequest
  ): Promise<AuthResponse> => {
    console.log("📝 Attempting registration with backend:", userData);
    try {
      const result = await authFunctions.register(userData);
      console.log("📝 Backend registration result:", result);

      if (result.success && result.token && result.user) {
        localStorage.setItem("auth_token", result.token);
        const userWithName = {
          ...result.user,
          name: `${result.user.firstName} ${result.user.lastName}`,
          emailAddresses: [{ emailAddress: result.user.email }], // Add for backward compatibility
        };
        console.log("📝 Setting registered user:", userWithName);
        setUser(userWithName);
        setIsAdmin(result.user.role === "ADMIN");
        setIsStudent(result.user.role === "STUDENT");
      }

      return result;
    } catch (error) {
      console.error("📝 Registration error:", error);
      return {
        success: false,
        message: "Registration failed. Please try again.",
      };
    }
  };

  const signOut = async () => {
    await authFunctions.logout();
    setUser(null);
    setIsAdmin(false);
    setIsStudent(false);
  };

  const getToken = async () => {
    return localStorage.getItem("auth_token");
  };

  const value = {
    user,
    isLoaded,
    isAdmin,
    isStudent,
    signOut,
    getToken,
    signInAsAdmin,
    signInAsStudent,
    signInWithBackend,
    registerWithBackend,
    isFallbackMode: false,
  };

  return (
    <SimpleAuthContext.Provider value={value}>
      {children}
    </SimpleAuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(SimpleAuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within a SimpleAuthProvider");
  }
  return context;
}

export function AdminRoute({ children }: { children: React.ReactNode }) {
  const { user, isAdmin } = useAuth();

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="mb-4 text-2xl font-bold">Authentication Required</h2>
          <p>Please sign in to access the admin dashboard.</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="mb-4 text-2xl font-bold">Access Denied</h2>
          <p>You don't have admin permissions.</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
