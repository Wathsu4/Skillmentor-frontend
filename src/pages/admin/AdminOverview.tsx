import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import { BookOpen, Users, Calendar, TrendingUp, Plus, Eye } from "lucide-react";

export default function AdminOverview() {
  // Mock stats - in real app, fetch from API
  const stats = [
    {
      title: "Total Classes",
      value: "12",
      icon: BookOpen,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Active Mentors",
      value: "8",
      icon: Users,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Pending Bookings",
      value: "5",
      icon: Calendar,
      color: "text-yellow-600",
      bgColor: "bg-yellow-100",
    },
    {
      title: "Completed Sessions",
      value: "23",
      icon: TrendingUp,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ];

  const quickActions = [
    {
      title: "Create New Class",
      description: "Add a new A/L subject class",
      href: "/admin/create-class",
      icon: Plus,
      color: "bg-blue-600 hover:bg-blue-700",
    },
    {
      title: "Add Mentor",
      description: "Register a new mentor to classes",
      href: "/admin/create-mentor",
      icon: Users,
      color: "bg-green-600 hover:bg-green-700",
    },
    {
      title: "Review Bookings",
      description: "Approve or complete session bookings",
      href: "/admin/manage-bookings",
      icon: Eye,
      color: "bg-purple-600 hover:bg-purple-700",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Manage your SkillMentor platform - classes, mentors, and student
          bookings
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const IconComponent = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <IconComponent className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {stat.value}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickActions.map((action) => {
            const IconComponent = action.icon;
            return (
              <Card
                key={action.title}
                className="hover:shadow-md transition-shadow"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center">
                    <div
                      className={`p-2 rounded-lg ${action.color} text-white`}
                    >
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <CardTitle className="ml-3 text-lg">
                      {action.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm mb-4">
                    {action.description}
                  </p>
                  <Link to={action.href}>
                    <Button size="sm" className="w-full">
                      Get Started
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Admin Guidelines */}
      <Card>
        <CardHeader>
          <CardTitle>Admin Guidelines</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex items-start">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <p>
                <strong>Classes:</strong> Create A/L subject classes that
                students can book sessions for
              </p>
            </div>
            <div className="flex items-start">
              <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <p>
                <strong>Mentors:</strong> Add qualified mentors and assign them
                to one or more classes
              </p>
            </div>
            <div className="flex items-start">
              <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <p>
                <strong>Bookings:</strong> Review student bookings, verify
                payments, and approve sessions
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
