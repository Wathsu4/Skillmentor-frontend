import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import SkillMentorLogo from "@/assets/logo.webp";
import { Menu, Shield } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { useAuth } from "@/contexts/SimpleAuth";

export function Navigation() {
  const { user, isAdmin, signInAsAdmin, signInAsStudent, signOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const CustomUserButton = ({ mobile = false }: { mobile?: boolean }) => {
    if (!user) return null;

    return (
      <div
        className={cn(
          "flex items-center gap-2",
          mobile && "flex-col items-center gap-2"
        )}
      >
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600">
          <span className="text-sm font-medium text-white">
            {user?.firstName?.charAt(0).toUpperCase() || "U"}
          </span>
        </div>
        {mobile && (
          <span className="text-sm">
            {user?.firstName} {user?.lastName}
          </span>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => signOut()}
          className="text-xs"
        >
          Sign Out
        </Button>
      </div>
    );
  };

  const NavItems = ({ mobile = false }: { mobile?: boolean }) => (
    <nav
      className={cn(
        "flex items-center gap-6 text-sm font-medium",
        mobile && "flex-col items-start gap-4"
      )}
    >
      {" "}
      <Link
        to="/classes"
        className="transition-colors hover:text-primary"
        onClick={() => mobile && setIsOpen(false)}
      >
        {" "}
        Classes
      </Link>{" "}
      <Link
        to="/"
        className="transition-colors hover:text-primary"
        onClick={() => mobile && setIsOpen(false)}
      >
        {" "}
        Tutors
      </Link>{" "}
      <Link
        to="/"
        className="transition-colors hover:text-primary"
        onClick={() => mobile && setIsOpen(false)}
      >
        About Us
      </Link>
      <Link
        to="/"
        className="transition-colors hover:text-primary"
        onClick={() => mobile && setIsOpen(false)}
      >
        Resources
      </Link>
    </nav>
  );
  const AuthButtons = ({ mobile = false }: { mobile?: boolean }) => (
    <div
      className={cn(
        "flex items-center gap-2",
        mobile && "flex-col items-stretch gap-4 w-full"
      )}
    >
      {user ? (
        <>
          <Link
            to="/dashboard"
            className={cn(mobile && "w-full")}
            onClick={() => mobile && setIsOpen(false)}
          >
            <Button variant="ghost" className={cn(mobile && "w-full")}>
              Dashboard
            </Button>
          </Link>
          {isAdmin && (
            <Link
              to="/admin"
              className={cn(mobile && "w-full")}
              onClick={() => mobile && setIsOpen(false)}
            >
              <Button
                variant="ghost"
                className={cn("gap-2", mobile && "w-full")}
              >
                <Shield className="w-4 h-4" />
                Admin
              </Button>
            </Link>
          )}
          <div
            className={cn(
              "flex items-center",
              mobile && "w-full justify-center"
            )}
          >
            <CustomUserButton mobile={mobile} />
          </div>
        </>
      ) : (
        <>
          <Button
            variant="ghost"
            className={cn(mobile && "w-full")}
            onClick={() => {
              signInAsAdmin?.();
              if (mobile) setIsOpen(false);
            }}
          >
            <Shield className="w-4 h-4 mr-2" />
            Admin Login
          </Button>
          <Button
            variant="ghost"
            className={cn(mobile && "w-full")}
            onClick={() => {
              if (signInAsStudent) {
                (signInAsStudent as () => void)();
              }
              if (mobile) setIsOpen(false);
            }}
          >
            Student Login
          </Button>
        </>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 py-2 text-white w-full bg-black backdrop-blur supports-[backdrop-filter]:bg-black/90">
      <div className="container flex flex-wrap items-center justify-between h-14">
        <div className="flex items-center">
          <Link to="/" className="flex items-center space-x-2">
            <img
              src={SkillMentorLogo}
              alt="SkillMentor Logo"
              className="rounded-full size-12"
            />
            <span className="text-xl font-semibold">SkillMentor</span>
          </Link>
          <div className="hidden ml-6 md:block">
            <NavItems />
          </div>
        </div>

        <div className="hidden md:flex">
          <AuthButtons />
        </div>

        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col mt-4 space-y-4">
                <NavItems mobile />
                <div className="pt-4 border-t">
                  <AuthButtons mobile />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
