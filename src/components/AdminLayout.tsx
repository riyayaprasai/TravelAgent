import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { LayoutDashboard, MapPin, Users, Calendar, LogOut } from "lucide-react";
import { authAPI } from "../lib/api";
import { toast } from "sonner";
import { useEffect, useState } from "react";

export function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const currentUser = authAPI.getCurrentUser();
    if (!currentUser) {
      toast.error("Please login to access dashboard");
      navigate("/login");
      return;
    }
    setUser(currentUser);
  }, [navigate]);

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    authAPI.logout();
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <div className="flex h-screen bg-muted/40">
      <aside className="w-64 border-r bg-background">
        <div className="h-16 border-b flex items-center px-6">
          <h2>Admin Dashboard</h2>
        </div>
        <nav className="p-4 space-y-2">
          <Link to="/admin">
            <Button
              variant={isActive("/admin") ? "secondary" : "ghost"}
              className="w-full justify-start"
            >
              <LayoutDashboard className="mr-2 h-4 w-4" />
              Overview
            </Button>
          </Link>
          <Link to="/admin/trips">
            <Button
              variant={isActive("/admin/trips") ? "secondary" : "ghost"}
              className="w-full justify-start"
            >
              <MapPin className="mr-2 h-4 w-4" />
              Trips
            </Button>
          </Link>
          <Link to="/admin/users">
            <Button
              variant={isActive("/admin/users") ? "secondary" : "ghost"}
              className="w-full justify-start"
            >
              <Users className="mr-2 h-4 w-4" />
              Users
            </Button>
          </Link>
          <Link to="/admin/bookings">
            <Button
              variant={isActive("/admin/bookings") ? "secondary" : "ghost"}
              className="w-full justify-start"
            >
              <Calendar className="mr-2 h-4 w-4" />
              Bookings
            </Button>
          </Link>
        </nav>
        <div className="absolute bottom-4 left-4 right-4 px-4">
          {user && (
            <div className="mb-2 px-2 py-1 text-sm text-muted-foreground">
              {user.name}
            </div>
          )}
          <Button variant="outline" className="w-full justify-start" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
