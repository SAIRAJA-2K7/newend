import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Building2, LogOut, User } from "lucide-react";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const userRole = sessionStorage.getItem("userRole");
  const userEmail = sessionStorage.getItem("userEmail");

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/");
  };

  // Don't show header on login page
  if (location.pathname === "/") {
    return null;
  }

  return (
    <header className="bg-sidebar border-b border-sidebar-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Building2 className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-xl font-bold text-sidebar-foreground">Smart City Portal</h1>
              <p className="text-xs text-muted-foreground">
                {userRole === "admin" ? "Administrator Dashboard" : "Citizen Services"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-sidebar-foreground">{userEmail || "Guest"}</span>
            </div>
            <Button onClick={handleLogout} variant="outline" size="sm">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}