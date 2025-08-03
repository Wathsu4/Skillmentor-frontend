import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/SimpleAuth";
import { Eye, EyeOff, Shield, UserPlus, LogIn } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { toast } from "@/hooks/use-toast";

type AuthMode = "login" | "register" | "admin";

export default function LoginPage() {
  const { user, signInAsAdmin, signInWithBackend, registerWithBackend } =
    useAuth();
  const navigate = useNavigate();

  // Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  // UI state
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>("login");

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  const resetForm = () => {
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setFirstName("");
    setLastName("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const handleModeSwitch = (mode: AuthMode) => {
    setAuthMode(mode);
    resetForm();
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = (): boolean => {
    if (!email || !password) {
      toast({
        title: "Missing Information",
        description: "Please enter both email and password.",
        variant: "destructive",
      });
      return false;
    }

    if (!validateEmail(email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return false;
    }

    if (password.length < 6) {
      toast({
        title: "Password Too Short",
        description: "Password must be at least 6 characters long.",
        variant: "destructive",
      });
      return false;
    }

    if (authMode === "register") {
      if (!firstName || !lastName) {
        toast({
          title: "Missing Information",
          description: "Please enter your first and last name.",
          variant: "destructive",
        });
        return false;
      }

      if (password !== confirmPassword) {
        toast({
          title: "Password Mismatch",
          description: "Passwords do not match.",
          variant: "destructive",
        });
        return false;
      }
    }

    return true;
  };

  const handleStudentLogin = async () => {
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      if (!signInWithBackend) {
        throw new Error("Backend authentication not available");
      }

      const result = await signInWithBackend(email, password);

      if (result.success) {
        toast({
          title: "Welcome Back!",
          description: "Successfully signed in to your account.",
        });
        navigate("/");
      } else {
        toast({
          title: "Login Failed",
          description:
            result.message || "Invalid credentials. Please try again.",
          variant: "destructive",
        });
      }
    } catch {
      toast({
        title: "Login Error",
        description: "Unable to connect to server. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleStudentRegister = async () => {
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      if (!registerWithBackend) {
        throw new Error("Backend registration not available");
      }

      const result = await registerWithBackend({
        firstName,
        lastName,
        email,
        password,
        confirmPassword,
      });

      if (result.success) {
        toast({
          title: "Welcome to SkillMentor!",
          description: "Your account has been created successfully.",
        });
        navigate("/");
      } else {
        toast({
          title: "Registration Failed",
          description:
            result.message || "Unable to create account. Please try again.",
          variant: "destructive",
        });
      }
    } catch {
      toast({
        title: "Registration Error",
        description: "Unable to connect to server. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdminLogin = () => {
    if (signInAsAdmin) {
      signInAsAdmin();
      toast({
        title: "Admin Access",
        description: "Welcome to the admin dashboard.",
      });
      navigate("/admin");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isLoading) {
      if (authMode === "login") {
        handleStudentLogin();
      } else if (authMode === "register") {
        handleStudentRegister();
      }
    }
  };

  // Admin Login View
  if (authMode === "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-full max-w-md">
          <Card className="shadow-lg">
            <CardHeader className="space-y-1 pb-6">
              <CardTitle className="text-2xl font-semibold text-center flex items-center justify-center">
                <Shield className="w-6 h-6 mr-2" />
                Admin Access
              </CardTitle>
              <p className="text-sm text-gray-600 text-center">
                Administrative login - no authentication required
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                onClick={handleAdminLogin}
                className="w-full h-11 bg-red-600 hover:bg-red-700 text-white font-medium"
              >
                Continue as Admin
              </Button>

              <div className="text-center">
                <button
                  onClick={() => handleModeSwitch("login")}
                  className="text-sm text-blue-600 hover:text-blue-500"
                >
                  ← Back to Student Login
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Main Login/Register View
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md">
        <Card className="shadow-lg">
          <CardHeader className="space-y-1 pb-6">
            <CardTitle className="text-2xl font-semibold text-center">
              {authMode === "login"
                ? "Sign in to SkillMentor"
                : "Create your account"}
            </CardTitle>
            <p className="text-sm text-gray-600 text-center">
              {authMode === "login"
                ? "Welcome back! Please sign in to continue."
                : "Welcome! Please fill in the details to get started."}
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Registration Fields */}
            {authMode === "register" && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-sm font-medium">
                      First Name
                    </Label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="h-11"
                      required
                      disabled={isLoading}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-sm font-medium">
                      Last Name
                    </Label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="h-11"
                      required
                      disabled={isLoading}
                    />
                  </div>
                </div>
              </>
            )}

            {/* Email Input */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={handleKeyPress}
                className="h-11"
                required
                disabled={isLoading}
              />
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="h-11 pr-10"
                  required
                  disabled={isLoading}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-400" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-400" />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password Input - Registration Only */}
            {authMode === "register" && (
              <div className="space-y-2">
                <Label
                  htmlFor="confirmPassword"
                  className="text-sm font-medium"
                >
                  Confirm Password
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="h-11 pr-10"
                    required
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    disabled={isLoading}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <Button
              className="w-full h-11 bg-yellow-400 hover:bg-yellow-500 text-black font-medium"
              onClick={
                authMode === "login"
                  ? handleStudentLogin
                  : handleStudentRegister
              }
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 mr-2 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                  {authMode === "login"
                    ? "Signing in..."
                    : "Creating account..."}
                </>
              ) : (
                <>
                  {authMode === "login" ? (
                    <LogIn className="w-4 h-4 mr-2" />
                  ) : (
                    <UserPlus className="w-4 h-4 mr-2" />
                  )}
                  {authMode === "login" ? "Sign In" : "Create Account"}
                </>
              )}
            </Button>

            {/* Mode Switch Link */}
            <div className="text-center pt-4">
              <p className="text-sm text-gray-600">
                {authMode === "login"
                  ? "Don't have an account? "
                  : "Already have an account? "}
                <button
                  onClick={() =>
                    handleModeSwitch(
                      authMode === "login" ? "register" : "login"
                    )
                  }
                  className="font-medium text-blue-600 hover:text-blue-500"
                  disabled={isLoading}
                >
                  {authMode === "login" ? "Sign up" : "Sign in"}
                </button>
              </p>
            </div>

            {/* Admin Access Link */}
            <div className="text-center pt-2">
              <button
                onClick={() => handleModeSwitch("admin")}
                className="text-sm text-red-600 hover:text-red-500 flex items-center justify-center mx-auto"
                disabled={isLoading}
              >
                <Shield className="w-3 h-3 mr-1" />
                Admin Access
              </button>
            </div>

            {/* Backend Status */}
            <div className="text-center pt-4 border-t border-gray-200">
              <div className="flex items-center justify-center space-x-1 text-xs text-gray-500">
                <span>Backend API:</span>
                <span className="font-semibold text-green-600">
                  localhost:8080
                </span>
              </div>
              <p className="text-xs text-blue-600 mt-1">
                Connected to Spring Boot backend
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
