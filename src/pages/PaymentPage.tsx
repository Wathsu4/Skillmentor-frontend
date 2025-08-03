import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, AlertCircle, CheckCircle } from "lucide-react";
import { MOCK_SESSIONS } from "@/lib/mockDataNew";
import { Session } from "@/lib/types";
import { useAuth } from "@/contexts/SimpleAuth";

export default function PaymentPage() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [session, setSession] = useState<Session | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  useEffect(() => {
    if (sessionId) {
      const foundSession = MOCK_SESSIONS.find((s) => s.id === sessionId);
      if (foundSession && foundSession.studentId === user?.id) {
        setSession(foundSession);
      }
    }
  }, [sessionId, user]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !session) return;

    setIsUploading(true);

    try {
      // Simulate file upload
      await new Promise((resolve) => setTimeout(resolve, 2000));
      // Update session status in mock data
      const sessionIndex = MOCK_SESSIONS.findIndex((s) => s.id === session.id);
      if (sessionIndex !== -1) {
        // Keep status as PENDING until admin approves payment
        MOCK_SESSIONS[sessionIndex].status = "PENDING";
        MOCK_SESSIONS[sessionIndex].bankSlipUrl = `/uploads/${file.name}`;
        MOCK_SESSIONS[sessionIndex].updatedAt = new Date().toISOString();
      }

      setUploadSuccess(true);

      // Redirect to dashboard after a short delay
      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setIsUploading(false);
    }
  };

  if (!session) {
    return (
      <div className="container py-10">
        <div className="max-w-md mx-auto text-center">
          <h1 className="text-2xl font-bold mb-4">Session not found</h1>
          <Button onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  if (uploadSuccess) {
    return (
      <div className="container py-10">
        <div className="max-w-md mx-auto">
          <Card>
            <CardHeader className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle className="text-green-600">
                Payment Submitted!
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground mb-4">
                Your payment slip has been uploaded successfully. You will be
                redirected to your dashboard shortly.
              </p>
              <p className="text-sm text-muted-foreground">
                We will review your payment and confirm your session within 24
                hours.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Upload Payment Slip</CardTitle>
            <p className="text-muted-foreground">
              Please upload your bank slip to confirm your session booking
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Session Details */}
            <div className="bg-muted p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Session Details</h3>
              <div className="space-y-1 text-sm">
                <p>
                  <strong>Class:</strong> {session.classroomName}
                </p>
                <p>
                  <strong>Mentor:</strong> {session.mentorName}
                </p>
                <p>
                  <strong>Date:</strong> {session.scheduledDate}
                </p>
                <p>
                  <strong>Time:</strong> {session.scheduledTime}
                </p>
                {session.description && (
                  <p>
                    <strong>Description:</strong> {session.description}
                  </p>
                )}
              </div>
            </div>

            {/* Payment Instructions */}
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                <div className="text-sm">
                  <h4 className="font-semibold text-blue-900 mb-2">
                    Payment Instructions:
                  </h4>
                  <ol className="list-decimal list-inside space-y-1 text-blue-800">
                    <li>Transfer the session fee to our bank account</li>
                    <li>Bank: ABC Bank, Account: 1234567890</li>
                    <li>
                      Include your session ID:{" "}
                      <code className="bg-blue-100 px-1 rounded">
                        {session.id}
                      </code>{" "}
                      in the reference
                    </li>
                    <li>Upload a clear photo of your bank slip below</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* File Upload Form */}
            <form onSubmit={handleUpload} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="bankSlip">Bank Slip Image</Label>
                <Input
                  id="bankSlip"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFileChange}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Accepted formats: JPG, PNG, PDF (Max size: 5MB)
                </p>
              </div>

              {file && (
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-800">
                    Selected: {file.name} (
                    {(file.size / 1024 / 1024).toFixed(2)} MB)
                  </p>
                </div>
              )}

              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/dashboard")}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={!file || isUploading}
                  className="flex-1"
                >
                  {isUploading ? (
                    <>
                      <Upload className="h-4 w-4 mr-2 animate-pulse" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Payment Slip
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
