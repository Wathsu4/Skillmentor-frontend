import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Users, BookOpen, Star } from "lucide-react";
import { createStudentApi } from "@/services/studentApi";
import { useAuth } from "@/contexts/SimpleAuth";
import { toast } from "@/hooks/use-toast";

interface MentorClass {
  name: string;
  studentCount: number;
}

interface MentorProfileData {
  id: number;
  first_name: string;
  last_name: string;
  title: string;
  profession: string;
  subject: string;
  qualification: string;
  session_fee: number;
  email: string;
  phone_number: string;
  address: string;
  classes: MentorClass[];
}

export default function MentorProfile() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getToken } = useAuth();
  const [mentor, setMentor] = useState<MentorProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMentorProfile = async () => {
      if (!id) return;

      try {
        const studentApi = createStudentApi(getToken);
        const response = await studentApi.getMentorProfile(parseInt(id));
        setMentor(response.data);
      } catch (error) {
        console.error("Error fetching mentor profile:", error);
        toast({
          title: "Error",
          description: "Failed to load mentor profile. Please try again.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchMentorProfile();
  }, [id, getToken]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading mentor profile...</p>
        </div>
      </div>
    );
  }

  if (!mentor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Mentor Not Found
          </h1>
          <p className="text-gray-600 mb-4">
            The mentor profile you're looking for doesn't exist.
          </p>
          <Button onClick={() => navigate("/classes")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Classes
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back Button */}
        <div className="mb-6">
          <Button variant="outline" onClick={() => navigate("/classes")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Classes
          </Button>
        </div>

        {/* Mentor Profile Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Profile Image Placeholder */}
              <div className="flex-shrink-0">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">
                    {mentor.first_name.charAt(0)}
                    {mentor.last_name.charAt(0)}
                  </span>
                </div>
              </div>

              {/* Mentor Info */}
              <div className="flex-1">
                <div className="mb-4">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {mentor.title} {mentor.first_name} {mentor.last_name}
                  </h1>
                  <p className="text-xl text-gray-600 mb-2">
                    {mentor.profession}
                  </p>
                  <Badge variant="secondary" className="text-sm">
                    {mentor.subject} Specialist
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-semibold text-gray-700">
                      Session Fee:
                    </span>
                    <p className="text-gray-600">
                      LKR {mentor.session_fee.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">
                      Classes Teaching:
                    </span>
                    <p className="text-gray-600">
                      {mentor.classes.length} classes
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Qualifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Star className="w-5 h-5 mr-2" />
                Qualifications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="text-gray-700 leading-relaxed">
                  {mentor.qualification}
                </p>
                <div className="pt-3 border-t">
                  <h4 className="font-semibold text-gray-700 mb-2">
                    Contact Information
                  </h4>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>
                      <span className="font-medium">Email:</span> {mentor.email}
                    </p>
                    <p>
                      <span className="font-medium">Phone:</span>{" "}
                      {mentor.phone_number}
                    </p>
                    <p>
                      <span className="font-medium">Location:</span>{" "}
                      {mentor.address}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Classes & Students */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BookOpen className="w-5 h-5 mr-2" />
                Classes & Students
              </CardTitle>
            </CardHeader>
            <CardContent>
              {mentor.classes.length > 0 ? (
                <div className="space-y-4">
                  {mentor.classes.map((cls, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <h4 className="font-medium text-gray-900">
                          {cls.name}
                        </h4>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Users className="w-4 h-4 mr-1" />
                        <span>{cls.studentCount} students booked</span>
                      </div>
                    </div>
                  ))}
                  <div className="pt-4 border-t">
                    <div className="text-center">
                      <p className="text-sm text-gray-600 mb-3">
                        Ready to book a session with {mentor.first_name}?
                      </p>
                      <Button
                        className="w-full"
                        onClick={() => navigate("/classes")}
                      >
                        View All Classes
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">No classes assigned yet.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
