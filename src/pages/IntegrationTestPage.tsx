import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { studentApi } from "@/services/api";

interface Student {
  student_id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  address: string;
  age: number;
  created_at: string;
  updated_at: string;
}

export default function IntegrationTestPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form state for creating new student
  const [newStudent, setNewStudent] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    address: "",
    age: 18,
  });

  // Fetch all data
  const fetchAllData = async () => {
    setLoading(true);
    try {
      const studentsRes = await studentApi.getAllStudents();
      setStudents(studentsRes.data);
      setError(null);
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to fetch data";
      setError(errorMessage);
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Create new student
  const handleCreateStudent = async () => {
    if (!newStudent.first_name || !newStudent.last_name || !newStudent.email) {
      setError("Please fill in all required fields");
      return;
    }

    setLoading(true);
    try {
      await studentApi.createStudent(newStudent);
      setNewStudent({
        first_name: "",
        last_name: "",
        email: "",
        phone_number: "",
        address: "",
        age: 18,
      });
      fetchAllData(); // Refresh list
      setError(null);
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to create student";
      setError(errorMessage);
      console.error("Create error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Initial data fetch
  useEffect(() => {
    fetchAllData();
  }, []);

  return (
    <div className="container p-6 mx-auto space-y-6">
      <div className="space-y-4 text-center">
        <h1 className="text-3xl font-bold">🧪 Student API Integration Test</h1>
        <p className="text-gray-600">
          Test student-related CRUD operations with your Spring Boot backend
          (Port 8080)
        </p>

        <div className="max-w-2xl p-4 mx-auto border border-blue-200 rounded-lg bg-blue-50">
          <h3 className="mb-2 font-semibold text-blue-900">
            ⚠️ MVP Note: Admin Functions via Dashboard
          </h3>
          <p className="mb-2 text-sm text-blue-800">
            Admin users can now access the full admin dashboard at /admin for
            managing classes, mentors, and bookings.
          </p>
        </div>

        {error && (
          <div className="max-w-2xl p-4 mx-auto border border-red-200 rounded-lg bg-red-50">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <Button onClick={fetchAllData} disabled={loading} className="mb-4">
          {loading ? "Loading..." : "Refresh All Data"}
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Students Section */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Students ({students.length})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={newStudent.first_name}
                    onChange={(e) =>
                      setNewStudent({
                        ...newStudent,
                        first_name: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={newStudent.last_name}
                    onChange={(e) =>
                      setNewStudent({
                        ...newStudent,
                        last_name: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newStudent.email}
                    onChange={(e) =>
                      setNewStudent({ ...newStudent, email: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={newStudent.phone_number}
                    onChange={(e) =>
                      setNewStudent({
                        ...newStudent,
                        phone_number: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={newStudent.address}
                    onChange={(e) =>
                      setNewStudent({ ...newStudent, address: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    value={newStudent.age}
                    onChange={(e) =>
                      setNewStudent({
                        ...newStudent,
                        age: parseInt(e.target.value) || 18,
                      })
                    }
                  />
                </div>
              </div>
              <Button onClick={handleCreateStudent} disabled={loading}>
                {loading ? "Creating..." : "Create Student"}
              </Button>

              <div className="space-y-2">
                {students.map((student) => (
                  <div
                    key={student.student_id}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div>
                      <div className="font-medium">
                        {student.first_name} {student.last_name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {student.email} | Age: {student.age}
                      </div>
                    </div>
                    <div className="text-xs text-gray-400">
                      ID: {student.student_id}
                    </div>
                  </div>
                ))}
                {students.length === 0 && (
                  <p className="py-4 text-center text-gray-500">
                    No students found
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
