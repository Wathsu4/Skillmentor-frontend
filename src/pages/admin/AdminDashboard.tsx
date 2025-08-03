import { Link, Outlet, useLocation } from "react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/SimpleAuth";
import { BookOpen, Users, Calendar, LayoutDashboard, Home } from "lucide-react";

export default function AdminDashboard() {
  const { user, signOut } = useAuth();
  const location = useLocation();

  const navigationItems = [
    {
      href: "/admin",
      label: "Overview",
      icon: LayoutDashboard,
      active: location.pathname === "/admin",
    },
    {
      href: "/admin/create-class",
      label: "Create Class",
      icon: BookOpen,
      active: location.pathname === "/admin/create-class",
    },
    {
      href: "/admin/create-mentor",
      label: "Create Mentor",
      icon: Users,
      active: location.pathname === "/admin/create-mentor",
    },
    {
      href: "/admin/manage-bookings",
      label: "Manage Bookings",
      icon: Calendar,
      active: location.pathname === "/admin/manage-bookings",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center space-x-2">
                <Home className="h-6 w-6 text-blue-600" />
                <span className="font-bold text-xl">SkillMentor</span>
              </Link>
              <div className="hidden md:block">
                <span className="px-3 py-1 bg-red-100 text-red-800 text-sm font-medium rounded-full">
                  Admin Dashboard
                </span>
              </div>
            </div>{" "}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Welcome, {user?.firstName || "Admin"}
              </span>
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600">
                  <span className="text-sm font-medium text-white">
                    {user?.firstName?.charAt(0).toUpperCase() || "A"}
                  </span>
                </div>
                <Button variant="ghost" size="sm" onClick={signOut}>
                  Sign Out
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Admin Menu</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {navigationItems.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <Link key={item.href} to={item.href}>
                      <Button
                        variant={item.active ? "default" : "ghost"}
                        className="w-full justify-start"
                        size="sm"
                      >
                        <IconComponent className="mr-2 h-4 w-4" />
                        {item.label}
                      </Button>
                    </Link>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
