import { useState, useEffect } from "react";
import { CalendarDays, Clock, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/SimpleAuth";
import { MOCK_SESSIONS } from "@/lib/mockDataNew";
import { Session } from "@/lib/types";
import { SessionStatus } from "@/utils/status";
import { Link } from "react-router";

export default function DashboardPage() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState<Session[]>([]);

  useEffect(() => {
    if (user) {
      // Filter sessions for the current user
      const userSessions = MOCK_SESSIONS.filter(
        (session) => session.studentId === user.id
      );
      setSessions(userSessions);
    }
  }, [user]);
  const getStatusColor = (status: SessionStatus): string => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-800";
      case "ACCEPTED":
        return "bg-green-100 text-green-800";
      case "COMPLETED":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: SessionStatus): string => {
    switch (status) {
      case "PENDING":
        return "Pending Admin Approval";
      case "ACCEPTED":
        return "Accepted - Session Scheduled";
      case "COMPLETED":
        return "Completed";
      default:
        return status;
    }
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container py-10">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {user.name}!</h1>
          <p className="text-muted-foreground mt-2">
            Manage your tutoring sessions and track your progress.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Sessions
              </CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{sessions.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Upcoming Sessions
              </CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {" "}
              <div className="text-2xl font-bold">
                {sessions.filter((s) => ["ACCEPTED"].includes(s.status)).length}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Completed Sessions
              </CardTitle>
              <CalendarDays className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {sessions.filter((s) => s.status === "COMPLETED").length}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Your Sessions</h2>
            <Link to="/">
              <Button>Book New Session</Button>
            </Link>
          </div>

          {sessions.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No sessions yet</h3>
                <p className="text-muted-foreground text-center mb-4">
                  Start your learning journey by booking your first session
                </p>
                <Link to="/">
                  <Button>Browse Classes</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {sessions.map((session) => (
                <Card key={session.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-4">
                          <h3 className="font-semibold text-lg">
                            {session.classroomName}
                          </h3>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              session.status
                            )}`}
                          >
                            {getStatusText(session.status)}
                          </span>
                        </div>
                        <p className="text-muted-foreground">
                          with {session.mentorName}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <CalendarDays className="h-4 w-4" />
                            <span>{session.scheduledDate}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>{session.scheduledTime}</span>
                          </div>
                        </div>
                        {session.description && (
                          <p className="text-sm">{session.description}</p>
                        )}
                      </div>{" "}
                      <div className="flex flex-col gap-2">
                        {/* MVP: No student actions needed - admin handles all status updates */}
                        {session.status === "ACCEPTED" && (
                          <div className="text-sm text-green-600 font-medium">
                            ✅ Session Approved - Wait for mentor contact
                          </div>
                        )}
                        {session.status === "PENDING" && (
                          <div className="text-sm text-yellow-600 font-medium">
                            ⏳ Awaiting admin approval
                          </div>
                        )}
                        {session.status === "COMPLETED" && (
                          <div className="text-sm text-gray-600 font-medium">
                            🎓 Session completed
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
