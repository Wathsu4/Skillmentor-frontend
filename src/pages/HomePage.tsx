import ClassroomCard from "@/components/ClassroomCard";
import { MOCK_CLASSROOMS } from "@/lib/mockDataNew";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/SimpleAuth";

export default function HomePage() {
  const { user } = useAuth();
  return (
    <div className="py-10">
      <div className="flex flex-col items-center justify-center space-y-8 text-center py-8">
        <div className="space-y-2">
          <h1 className="text-5xl tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            SkillMentor - A/L Tutoring Platform
          </h1>
          <p className="mx-auto text-gray-500 md:text-xl dark:text-gray-400 max-w-xs sm:max-w-full">
            Book one-on-one tutoring sessions with qualified mentors for A/L
            subjects. <br className="hidden sm:block" />
            Chemistry, Biology, Physics, Mathematics & More.
          </p>
        </div>{" "}
        {user ? (
          <div className="flex gap-4">
            <Link to="/classes">
              <Button size="lg" className="text-xl">
                Browse Classes
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="lg" variant="outline" className="text-xl">
                Go to Dashboard
              </Button>
            </Link>
          </div>
        ) : (
          <Link to="/login">
            <Button size="lg" className="text-xl">
              Sign up to see all tutors
            </Button>
          </Link>
        )}
      </div>
      <div className="space-y-8 mt-8 container bg-background">
        <h1 className="lg:text-5xl md:text-4xl sm:text-3xl text-3xl">
          Available A/L Classes with Mentors
        </h1>
        <p className="text-gray-600 text-lg">
          Each class is taught by qualified mentors. Select your subject to book
          a one-on-one session.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MOCK_CLASSROOMS.map((classroom) => (
            <ClassroomCard key={classroom.id} classroom={classroom} />
          ))}
        </div>
      </div>
    </div>
  );
}
