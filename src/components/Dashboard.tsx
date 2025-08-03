import React, { useState } from "react";
import { StudentManager } from "./StudentManager";
import { ClassroomManager } from "./ClassroomManager";

export const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "students" | "mentors" | "classrooms" | "sessions"
  >("students");

  const tabs = [
    {
      id: "students" as const,
      label: "Students",
      component: <StudentManager />,
    },
    {
      id: "mentors" as const,
      label: "Mentors",
      component: (
        <div className="p-6">
          <h2 className="text-2xl">Mentor Management - Coming Soon</h2>
        </div>
      ),
    },
    {
      id: "classrooms" as const,
      label: "Classrooms",
      component: <ClassroomManager />,
    },
    {
      id: "sessions" as const,
      label: "Sessions",
      component: (
        <div className="p-6">
          <h2 className="text-2xl">Session Management - Coming Soon</h2>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-3xl font-bold text-gray-900">SkillMentor</h1>
              <span className="ml-2 px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">
                Connected to Backend
              </span>
            </div>{" "}
            <div className="text-sm text-gray-600">
              Backend: http://localhost:8080/api/v1
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>{tabs.find((tab) => tab.id === activeTab)?.component}</main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-4 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm">
            SkillMentor Dashboard - Frontend: React + TypeScript + Vite |
            Backend: Spring Boot + MySQL
          </p>
        </div>
      </footer>
    </div>
  );
};
