import { LayoutDashboard, MapPin, Users, Calendar } from "lucide-react";

export const sidebarItems = [
  {
    id: 1,
    href: "/admin",
    icon: LayoutDashboard,
    label: "Overview",
  },
  {
    id: 2,
    href: "/admin/trips",
    icon: MapPin,
    label: "Trips",
  },
  {
    id: 3,
    href: "/admin/users",
    icon: Users,
    label: "Users",
  },
  {
    id: 4,
    href: "/admin/bookings",
    icon: Calendar,
    label: "Bookings",
  },
];
