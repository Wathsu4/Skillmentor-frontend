import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { createAdminApi } from "@/services/adminApi";
import { Calendar, CheckCircle, Clock, Filter, RefreshCw } from "lucide-react";
import { getStatusColor, getStatusLabel } from "@/utils/status";
import { useAuth } from "@/contexts/SimpleAuth";

interface Session {
  session_id: number;
  classroom_title: string;
  student_name: string;
  mentor_name: string;
  session_date: string;
  session_duration: number;
  status: "PENDING" | "ACCEPTED" | "COMPLETED";
  created_at: string;
  payment_slip_url?: string;
  admin_notes?: string;
}

type FilterStatus = "ALL" | "PENDING" | "ACCEPTED" | "COMPLETED";

export default function ManageBookings() {
  const { getToken } = useAuth();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<FilterStatus>("ALL");
  const [updatingSession, setUpdatingSession] = useState<number | null>(null);
  // Fetch sessions based on filter
  const fetchSessions = async () => {
    setLoading(true);
    try {
      const adminApi = createAdminApi(getToken);
      const response =
        statusFilter === "ALL"
          ? await adminApi.getAllSessions()
          : await adminApi.getAllSessions({ status: statusFilter });

      setSessions(response.data);
    } catch (error) {
      console.error("Error fetching sessions:", error);
      toast({
        title: "Error",
        description: "Failed to load sessions. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };
  // Update session status
  const updateSessionStatus = async (
    sessionId: number,
    newStatus: "ACCEPTED" | "COMPLETED"
  ) => {
    setUpdatingSession(sessionId);
    try {
      const adminApi = createAdminApi(getToken);
      await adminApi.updateSessionStatus({
        session_id: sessionId,
        status: newStatus,
        admin_notes:
          newStatus === "ACCEPTED"
            ? "Session approved by admin"
            : "Session completed by admin",
        updated_at: new Date().toISOString(),
      });

      // Update local state
      setSessions((prev) =>
        prev.map((session) =>
          session.session_id === sessionId
            ? { ...session, status: newStatus }
            : session
        )
      );

      toast({
        title: "Success!",
        description: `Session ${newStatus.toLowerCase()} successfully.`,
      });
    } catch (error) {
      console.error("Error updating session:", error);
      toast({
        title: "Error",
        description: "Failed to update session. Please try again.",
        variant: "destructive",
      });
    } finally {
      setUpdatingSession(null);
    }
  }; // Fetch sessions on component mount and filter change
  useEffect(() => {
    const loadSessions = async () => {
      setLoading(true);
      try {
        const adminApi = createAdminApi(getToken);
        const response =
          statusFilter === "ALL"
            ? await adminApi.getAllSessions()
            : await adminApi.getAllSessions({ status: statusFilter });

        setSessions(response.data);
      } catch (error) {
        console.error("Error fetching sessions:", error);
        toast({
          title: "Error",
          description: "Failed to load sessions. Please try again.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    loadSessions();
  }, [statusFilter, getToken]);

  const filteredSessions = sessions;

  const statusCounts = {
    ALL: sessions.length,
    PENDING: sessions.filter((s) => s.status === "PENDING").length,
    ACCEPTED: sessions.filter((s) => s.status === "ACCEPTED").length,
    COMPLETED: sessions.filter((s) => s.status === "COMPLETED").length,
  };

  const filterOptions: { key: FilterStatus; label: string; color: string }[] = [
    { key: "ALL", label: "All Sessions", color: "bg-gray-100 text-gray-800" },
    {
      key: "PENDING",
      label: "Pending",
      color: "bg-yellow-100 text-yellow-800",
    },
    { key: "ACCEPTED", label: "Accepted", color: "bg-blue-100 text-blue-800" },
    {
      key: "COMPLETED",
      label: "Completed",
      color: "bg-green-100 text-green-800",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manage Bookings</h1>
          <p className="text-gray-600 mt-2">
            Review, approve, and complete student session bookings
          </p>
        </div>
        <Button onClick={fetchSessions} disabled={loading} variant="outline">
          <RefreshCw
            className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`}
          />
          Refresh
        </Button>
      </div>

      {/* Status Filter */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Filter className="mr-2 h-5 w-5" />
            Filter by Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {filterOptions.map((option) => (
              <Button
                key={option.key}
                variant={statusFilter === option.key ? "default" : "outline"}
                onClick={() => setStatusFilter(option.key)}
                className="text-sm"
              >
                {option.label} ({statusCounts[option.key]})
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Sessions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Session Bookings ({filteredSessions.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
              <span className="ml-2">Loading sessions...</span>
            </div>
          ) : filteredSessions.length === 0 ? (
            <div className="text-center py-8">
              <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No sessions found
              </h3>
              <p className="text-gray-600">
                {statusFilter === "ALL"
                  ? "No sessions have been booked yet."
                  : `No ${statusFilter.toLowerCase()} sessions found.`}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-900">
                      Class
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">
                      Student
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">
                      Mentor
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">
                      Date
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">
                      Duration
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSessions.map((session) => (
                    <tr
                      key={session.session_id}
                      className="border-b hover:bg-gray-50"
                    >
                      <td className="py-3 px-4">
                        <div className="font-medium">
                          {session.classroom_title}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium">
                          {session.student_name}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium">{session.mentor_name}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-sm">
                          {new Date(session.session_date).toLocaleDateString()}
                        </div>
                        <div className="text-xs text-gray-500">
                          {new Date(session.session_date).toLocaleTimeString()}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-sm">
                          {session.session_duration} min
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getStatusColor(session.status)}>
                          {getStatusLabel(session.status)}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          {session.status === "PENDING" && (
                            <Button
                              size="sm"
                              onClick={() =>
                                updateSessionStatus(
                                  session.session_id,
                                  "ACCEPTED"
                                )
                              }
                              disabled={updatingSession === session.session_id}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              {updatingSession === session.session_id ? (
                                <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-1"></div>
                              ) : (
                                <CheckCircle className="mr-1 h-3 w-3" />
                              )}
                              Approve
                            </Button>
                          )}
                          {session.status === "ACCEPTED" && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() =>
                                updateSessionStatus(
                                  session.session_id,
                                  "COMPLETED"
                                )
                              }
                              disabled={updatingSession === session.session_id}
                            >
                              {updatingSession === session.session_id ? (
                                <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-gray-900 mr-1"></div>
                              ) : (
                                <Clock className="mr-1 h-3 w-3" />
                              )}
                              Complete
                            </Button>
                          )}
                          {session.status === "COMPLETED" && (
                            <Badge variant="secondary" className="text-xs">
                              Finished
                            </Badge>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Guidelines */}
      <Card>
        <CardHeader>
          <CardTitle>Session Management Guidelines</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex items-start">
              <div className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <p>
                <strong>Pending Sessions:</strong> Review student payment slip
                and approve genuine bookings
              </p>
            </div>
            <div className="flex items-start">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <p>
                <strong>Accepted Sessions:</strong> Sessions confirmed and ready
                to be conducted
              </p>
            </div>
            <div className="flex items-start">
              <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <p>
                <strong>Completed Sessions:</strong> Mark as completed after the
                mentoring session ends
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
