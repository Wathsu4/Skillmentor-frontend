import ClassroomCard from "@/components/ClassroomCard";
import { MOCK_CLASSROOMS } from "@/lib/mockDataNew";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function ClassesPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">
                Available Classes
              </h1>
              <p className="mt-2 text-gray-600 text-lg">
                Choose from our selection of A/L subjects and connect with
                qualified mentors.
              </p>
            </div>
            <Link to="/">
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>

        {/* Classes Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MOCK_CLASSROOMS.map((classroom) => (
            <ClassroomCard key={classroom.id} classroom={classroom} />
          ))}
        </div>

        {/* Empty State */}
        {MOCK_CLASSROOMS.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No Classes Available
            </h3>
            <p className="text-gray-600 mb-4">
              Classes are currently being prepared. Please check back later.
            </p>
            <Link to="/">
              <Button>Return to Home</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
