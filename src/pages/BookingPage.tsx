import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MOCK_CLASSROOMS, MOCK_SESSIONS } from "@/lib/mockDataNew";
import { useAuth } from "@/contexts/SimpleAuth";
import { BookingFormData } from "@/lib/types";
import { SessionStatus } from "@/utils/status";

export default function BookingPage() {
  const { classroomId } = useParams<{ classroomId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [selectedMentorId, setSelectedMentorId] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const classroom = MOCK_CLASSROOMS.find((c) => c.id === classroomId);

  if (!classroom) {
    return (
      <div className="container py-10">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Classroom not found</h1>
          <Button onClick={() => navigate("/")} className="mt-4">
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedMentorId || !selectedDate || !selectedTime) return;

    setIsSubmitting(true);

    try {
      // Create new session booking
      const bookingData: BookingFormData = {
        studentId: user.id,
        mentorId: selectedMentorId,
        classroomId: classroom.id,
        preferredDate: selectedDate,
        preferredTime: selectedTime,
        description: description.trim() || undefined,
      };

      const selectedMentor = classroom.mentors.find(
        (m) => m.id === selectedMentorId
      );
      const newSession = {
        id: `session_${Date.now()}`,
        studentId: user.id,
        studentName: user.name || `${user.firstName} ${user.lastName}`,
        studentEmail: user.email,
        mentorId: selectedMentorId,
        mentorName: selectedMentor?.name || "Unknown Mentor",
        classroomId: classroom.id,
        classroomName: classroom.name,
        scheduledDate: selectedDate,
        scheduledTime: selectedTime,
        description: bookingData.description,
        status: "PENDING" as SessionStatus, // MVP: Student submits, admin approves
        bankSlipUrl: undefined,
        meetingLink: undefined,
        feedback: undefined,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      MOCK_SESSIONS.push(newSession);

      // Redirect to payment page
      navigate(`/payment/${newSession.id}`);
    } catch (error) {
      console.error("Failed to create booking:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const availableTimes = [
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
    "20:00",
  ];

  return (
    <div className="container py-10">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Book a Session</CardTitle>
            <p className="text-muted-foreground">
              Schedule a 1-on-1 session for <strong>{classroom.name}</strong>
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmitBooking} className="space-y-6">
              {/* Mentor Selection */}
              <div className="space-y-2">
                <Label htmlFor="mentor">Select Mentor</Label>
                <select
                  id="mentor"
                  value={selectedMentorId}
                  onChange={(e) => setSelectedMentorId(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md border-input bg-background"
                  required
                >
                  <option value="">Choose a mentor...</option>
                  {classroom.mentors.map((mentor) => (
                    <option key={mentor.id} value={mentor.id}>
                      {mentor.name} - {mentor.specialization}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date Selection */}
              <div className="space-y-2">
                <Label htmlFor="date">Preferred Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>

              {/* Time Selection */}
              <div className="space-y-2">
                <Label htmlFor="time">Preferred Time</Label>
                <select
                  id="time"
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md border-input bg-background"
                  required
                >
                  <option value="">Choose a time...</option>
                  {availableTimes.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">
                  Session Description (Optional)
                </Label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what you'd like to focus on in this session..."
                  className="w-full px-3 py-2 border border-input bg-background rounded-md min-h-[100px] resize-vertical"
                />
              </div>

              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/")}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={
                    isSubmitting ||
                    !selectedMentorId ||
                    !selectedDate ||
                    !selectedTime
                  }
                  className="flex-1"
                >
                  {isSubmitting ? "Booking..." : "Book Session"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
