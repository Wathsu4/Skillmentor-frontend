import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import HomePage from "@/pages/HomePage";
import LoginPage from "@/pages/LoginPage";
import DashboardPage from "@/pages/DashboardPage";
import PaymentPage from "@/pages/PaymentPage";
import BookingPage from "@/pages/BookingPage";
import MentorProfile from "@/pages/MentorProfile";
import ClassesPage from "@/pages/ClassesPage";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import IntegrationTestPage from "@/pages/IntegrationTestPage";
import AdminDebug from "@/pages/AdminDebug";

// Admin Components
import { SimpleAuthProvider, AdminRoute } from "@/contexts/SimpleAuth";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminOverview from "@/pages/admin/AdminOverview";
import CreateClass from "@/pages/admin/CreateClass";
import CreateMentor from "@/pages/admin/CreateMentor";
import ManageBookings from "@/pages/admin/ManageBookings";

function App() {
  return (
    <SimpleAuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route
            path="/"
            element={
              <Layout>
                <HomePage />
              </Layout>
            }
          />
          <Route
            path="/login"
            element={
              <Layout>
                <LoginPage />
              </Layout>
            }
          />
          <Route
            path="/integration-test"
            element={
              <Layout>
                <IntegrationTestPage />
              </Layout>
            }
          />{" "}
          <Route
            path="/admin-debug"
            element={
              <Layout>
                <AdminDebug />
              </Layout>
            }
          />
          <Route
            path="/classes"
            element={
              <Layout>
                <ProtectedRoute>
                  <ClassesPage />
                </ProtectedRoute>
              </Layout>
            }
          />
          <Route
            path="/mentor/:id"
            element={
              <Layout>
                <ProtectedRoute>
                  <MentorProfile />
                </ProtectedRoute>
              </Layout>
            }
          />
          {/* Student Protected Routes */}
          <Route
            path="/book-session/:classroomId"
            element={
              <Layout>
                <ProtectedRoute>
                  <BookingPage />
                </ProtectedRoute>
              </Layout>
            }
          />
          <Route
            path="/dashboard"
            element={
              <Layout>
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              </Layout>
            }
          />
          <Route
            path="/payment/:sessionId"
            element={
              <Layout>
                <ProtectedRoute>
                  <PaymentPage />
                </ProtectedRoute>
              </Layout>
            }
          />{" "}
          {/* Admin Protected Routes */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          >
            {" "}
            <Route index element={<AdminOverview />} />
            <Route path="create-class" element={<CreateClass />} />
            <Route path="create-mentor" element={<CreateMentor />} />
            <Route path="manage-bookings" element={<ManageBookings />} />
          </Route>
          {/* Fallback */}
          <Route
            path="*"
            element={
              <Layout>
                <LoginPage />
              </Layout>
            }
          />{" "}
        </Routes>
      </BrowserRouter>
    </SimpleAuthProvider>
  );
}

export default App;
