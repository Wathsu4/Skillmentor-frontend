import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { createAdminApi } from "@/services/adminApi";
import { Users, Upload, CheckCircle } from "lucide-react";
import { useAuth } from "@/contexts/SimpleAuth";

const createMentorSchema = z.object({
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email is required"),
  phone_number: z.string().min(1, "Phone number is required"),
  address: z.string().min(1, "Address is required"),
  title: z.string().min(1, "Title is required"),
  profession: z.string().min(1, "Profession is required"),
  session_fee: z.number().min(0, "Session fee must be positive"),
  subject: z.string().min(1, "Subject is required"),
  qualification: z.string().min(1, "Qualification is required"),
});

type CreateMentorForm = z.infer<typeof createMentorSchema>;

interface Classroom {
  classroom_id: number;
  title: string;
  enrolled_student_count: number;
}

export default function CreateMentor() {
  const { getToken } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [classrooms, setClassrooms] = useState<Classroom[]>([]);
  const [selectedClassrooms, setSelectedClassrooms] = useState<number[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateMentorForm>({
    resolver: zodResolver(createMentorSchema),
  });

  // Fetch available classrooms on component mount
  useEffect(() => {
    const fetchClassrooms = async () => {
      try {
        const adminApi = createAdminApi(getToken);
        const response = await adminApi.getAllClassrooms();
        setClassrooms(response.data);
      } catch (error) {
        console.error("Error fetching classrooms:", error);
        toast({
          title: "Warning",
          description: "Could not load available classes.",
          variant: "destructive",
        });
      }
    };

    fetchClassrooms();
  }, [getToken]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClassroomToggle = (classroomId: number) => {
    setSelectedClassrooms((prev) =>
      prev.includes(classroomId)
        ? prev.filter((id) => id !== classroomId)
        : [...prev, classroomId]
    );
  };
  const onSubmit = async (data: CreateMentorForm) => {
    setIsSubmitting(true);
    try {
      // Create the mentor
      const adminApi = createAdminApi(getToken);
      await adminApi.createMentor({
        first_name: data.first_name,
        last_name: data.last_name,
        email: data.email,
        phone_number: data.phone_number,
        address: data.address,
        title: data.title,
        profession: data.profession,
        session_fee: data.session_fee,
        subject: data.subject,
        qualification: data.qualification,
      });

      // TODO: Handle mentor-classroom assignments
      // In a real app, you'd have an API endpoint to assign mentors to classrooms

      // TODO: Handle image upload
      // Upload mentor image to file storage service

      toast({
        title: "Success!",
        description: `Mentor "${data.first_name} ${data.last_name}" has been created successfully.`,
      });

      setSubmitSuccess(true);
      reset();
      setSelectedImage(null);
      setImagePreview(null);
      setSelectedClassrooms([]);

      // Reset success state after 3 seconds
      setTimeout(() => setSubmitSuccess(false), 3000);
    } catch (error) {
      console.error("Error creating mentor:", error);
      toast({
        title: "Error",
        description: "Failed to create mentor. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Create New Mentor</h1>
        <p className="mt-2 text-gray-600">
          Add a qualified mentor and assign them to classes
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Form Card */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Mentor Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Personal Information */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="first_name">First Name *</Label>
                    <Input
                      id="first_name"
                      placeholder="John"
                      {...register("first_name")}
                      className={errors.first_name ? "border-red-500" : ""}
                    />
                    {errors.first_name && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.first_name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="last_name">Last Name *</Label>
                    <Input
                      id="last_name"
                      placeholder="Doe"
                      {...register("last_name")}
                      className={errors.last_name ? "border-red-500" : ""}
                    />
                    {errors.last_name && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.last_name.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="title">Title *</Label>
                    <Input
                      id="title"
                      placeholder="Dr. / Mr. / Ms."
                      {...register("title")}
                      className={errors.title ? "border-red-500" : ""}
                    />
                    {errors.title && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.title.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john.doe@example.com"
                      {...register("email")}
                      className={errors.email ? "border-red-500" : ""}
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="phone_number">Phone Number *</Label>
                    <Input
                      id="phone_number"
                      placeholder="+94771234567"
                      {...register("phone_number")}
                      className={errors.phone_number ? "border-red-500" : ""}
                    />
                    {errors.phone_number && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.phone_number.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="session_fee">Session Fee (LKR) *</Label>
                    <Input
                      id="session_fee"
                      type="number"
                      min="0"
                      placeholder="2000"
                      {...register("session_fee", { valueAsNumber: true })}
                      className={errors.session_fee ? "border-red-500" : ""}
                    />
                    {errors.session_fee && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.session_fee.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <Label htmlFor="address">Address *</Label>
                  <Input
                    id="address"
                    placeholder="Colombo, Sri Lanka"
                    {...register("address")}
                    className={errors.address ? "border-red-500" : ""}
                  />
                  {errors.address && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.address.message}
                    </p>
                  )}
                </div>

                {/* Professional Information */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="profession">Profession *</Label>
                    <Input
                      id="profession"
                      placeholder="Chemistry Teacher"
                      {...register("profession")}
                      className={errors.profession ? "border-red-500" : ""}
                    />
                    {errors.profession && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.profession.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="subject">Subject/Specialization *</Label>
                    <Input
                      id="subject"
                      placeholder="A/L Chemistry"
                      {...register("subject")}
                      className={errors.subject ? "border-red-500" : ""}
                    />
                    {errors.subject && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.subject.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <Label htmlFor="qualification">Qualification *</Label>
                  <Textarea
                    id="qualification"
                    placeholder="PhD in Chemistry, University of Colombo"
                    {...register("qualification")}
                    className={errors.qualification ? "border-red-500" : ""}
                    rows={3}
                  />
                  {errors.qualification && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.qualification.message}
                    </p>
                  )}
                </div>

                {/* Image Upload */}
                <div>
                  <Label htmlFor="image">Mentor Image (Optional)</Label>
                  <div className="mt-1">
                    <input
                      id="image"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                    <label
                      htmlFor="image"
                      className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm cursor-pointer hover:bg-gray-50"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Choose Image
                    </label>
                    {selectedImage && (
                      <p className="mt-2 text-sm text-gray-600">
                        Selected: {selectedImage.name}
                      </p>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 mr-2 border-b-2 border-white rounded-full animate-spin"></div>
                      Creating Mentor...
                    </>
                  ) : submitSuccess ? (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Mentor Created!
                    </>
                  ) : (
                    "Create Mentor"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Preview Card */}
          <Card>
            <CardHeader>
              <CardTitle>Image Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-6 text-center border-2 border-gray-300 border-dashed rounded-lg">
                {imagePreview ? (
                  <div className="space-y-4">
                    <img
                      src={imagePreview}
                      alt="Mentor preview"
                      className="object-cover w-24 h-24 mx-auto rounded-full"
                    />
                    <p className="text-sm text-gray-600">
                      Profile picture preview
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Users className="w-12 h-12 mx-auto text-gray-400" />
                    <p className="text-gray-500">Upload image to preview</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Class Assignment */}
          <Card>
            <CardHeader>
              <CardTitle>Assign to Classes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {classrooms.length > 0 ? (
                  classrooms.map((classroom) => (
                    <label
                      key={classroom.classroom_id}
                      className="flex items-center p-2 space-x-2 rounded cursor-pointer hover:bg-gray-50"
                    >
                      <input
                        type="checkbox"
                        checked={selectedClassrooms.includes(
                          classroom.classroom_id
                        )}
                        onChange={() =>
                          handleClassroomToggle(classroom.classroom_id)
                        }
                        className="border-gray-300 rounded"
                      />
                      <span className="text-sm">{classroom.title}</span>
                      <span className="text-xs text-gray-500">
                        ({classroom.enrolled_student_count} students)
                      </span>
                    </label>
                  ))
                ) : (
                  <p className="text-sm text-gray-500">
                    No classes available. Create classes first.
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
