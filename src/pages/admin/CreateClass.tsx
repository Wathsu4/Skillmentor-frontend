import { useState } from "react";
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
import { useAuth } from "@/contexts/SimpleAuth";
import { BookOpen, Upload, CheckCircle } from "lucide-react";

const createClassSchema = z.object({
  title: z
    .string()
    .min(1, "Class name is required")
    .min(3, "Class name must be at least 3 characters"),
  description: z.string().optional(),
  enrolled_student_count: z.number().min(0, "Student count must be positive"),
});

type CreateClassForm = z.infer<typeof createClassSchema>;

export default function CreateClass() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const { getToken } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateClassForm>({
    resolver: zodResolver(createClassSchema),
    defaultValues: {
      enrolled_student_count: 0,
    },
  });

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
  const onSubmit = async (data: CreateClassForm) => {
    setIsSubmitting(true);
    try {
      // Create authenticated API instance
      const adminApi = createAdminApi(getToken);

      // Create the class
      await adminApi.createClassroom({
        title: data.title,
        enrolled_student_count: data.enrolled_student_count,
      });

      // TODO: Handle image upload if needed
      // In a real app, you'd upload the image to a file storage service
      // and include the image_url in the class creation

      toast({
        title: "Success!",
        description: `Class "${data.title}" has been created successfully.`,
      });

      setSubmitSuccess(true);
      reset();
      setSelectedImage(null);
      setImagePreview(null);

      // Reset success state after 3 seconds
      setTimeout(() => setSubmitSuccess(false), 3000);
    } catch (error) {
      console.error("Error creating class:", error);
      toast({
        title: "Error",
        description: "Failed to create class. Please try again.",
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
        <h1 className="text-3xl font-bold text-gray-900">Create New Class</h1>
        <p className="text-gray-600 mt-2">
          Add a new A/L subject class for students to book sessions
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BookOpen className="mr-2 h-5 w-5" />
              Class Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Class Name */}
              <div>
                <Label htmlFor="title">Class Name *</Label>
                <Input
                  id="title"
                  placeholder="e.g., A/L Chemistry, A/L Biology"
                  {...register("title")}
                  className={errors.title ? "border-red-500" : ""}
                />
                {errors.title && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.title.message}
                  </p>
                )}
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  placeholder="Brief description of the class..."
                  {...register("description")}
                  rows={3}
                />
              </div>

              {/* Student Count */}
              <div>
                <Label htmlFor="enrolled_student_count">
                  Initial Student Count
                </Label>
                <Input
                  id="enrolled_student_count"
                  type="number"
                  min="0"
                  placeholder="0"
                  {...register("enrolled_student_count", {
                    valueAsNumber: true,
                  })}
                  className={
                    errors.enrolled_student_count ? "border-red-500" : ""
                  }
                />
                {errors.enrolled_student_count && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.enrolled_student_count.message}
                  </p>
                )}
              </div>

              {/* Image Upload */}
              <div>
                <Label htmlFor="image">Class Image (Optional)</Label>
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
                    className="cursor-pointer inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                  >
                    <Upload className="mr-2 h-4 w-4" />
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
              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Creating Class...
                  </>
                ) : submitSuccess ? (
                  <>
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Class Created!
                  </>
                ) : (
                  "Create Class"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Preview Card */}
        <Card>
          <CardHeader>
            <CardTitle>Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              {imagePreview ? (
                <div className="space-y-4">
                  <img
                    src={imagePreview}
                    alt="Class preview"
                    className="mx-auto h-32 w-32 object-cover rounded-lg"
                  />
                  <p className="text-sm text-gray-600">
                    This is how your class image will appear
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="text-gray-500">
                    Upload an image to see preview
                  </p>
                </div>
              )}
            </div>

            {/* Guidelines */}
            <div className="mt-6 space-y-3">
              <h4 className="font-medium text-gray-900">Guidelines:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Use clear, descriptive names (e.g., "A/L Chemistry")</li>
                <li>• Images should be at least 300x300 pixels</li>
                <li>• Supported formats: JPG, PNG, GIF</li>
                <li>• Keep file size under 5MB</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
