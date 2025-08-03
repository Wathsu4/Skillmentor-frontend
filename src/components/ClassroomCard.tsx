import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, BookOpen, Clock } from "lucide-react";
import { Classroom } from "@/lib/types";
import { Link } from "react-router";

interface ClassroomCardProps {
  classroom: Classroom;
}

export default function ClassroomCard({ classroom }: ClassroomCardProps) {
  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          <img
            src={classroom.imageUrl}
            alt={classroom.name}
            className="object-cover w-16 h-16 rounded-lg"
          />
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg truncate">{classroom.name}</CardTitle>
            <p className="text-sm text-muted-foreground">{classroom.subject}</p>
            <div className="flex items-center gap-1 mt-1">
              <BookOpen className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">
                {classroom.mentors.length} mentor
                {classroom.mentors.length !== 1 ? "s" : ""} available
              </span>
              {classroom.isActive && (
                <Badge variant="secondary" className="ml-2 text-xs">
                  Active
                </Badge>
              )}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
            {classroom.description}
          </p>
        </div>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{classroom.mentors.length} mentors</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>1-on-1 sessions</span>
          </div>
        </div>{" "}
        <div className="pt-2 space-y-2">
          {/* Mentor Profile Links */}
          {classroom.mentors.length > 0 && (
            <div className="mb-3">
              <p className="text-sm text-muted-foreground mb-2">
                Meet your mentors:
              </p>
              <div className="space-y-1">
                {classroom.mentors.slice(0, 2).map((mentor) => (
                  <Link
                    key={mentor.id}
                    to={`/mentor/${mentor.id}`}
                    className="block"
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full justify-start text-left"
                    >
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {mentor.name.charAt(0)}
                        </div>
                        <span className="truncate">{mentor.name}</span>
                      </div>
                    </Button>
                  </Link>
                ))}
                {classroom.mentors.length > 2 && (
                  <p className="text-xs text-muted-foreground text-center">
                    +{classroom.mentors.length - 2} more mentors
                  </p>
                )}
              </div>
            </div>
          )}

          <Link to={`/book-session/${classroom.id}`}>
            <Button className="w-full" disabled={!classroom.isActive}>
              {classroom.isActive
                ? "Schedule Session"
                : "Currently Unavailable"}
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
