import { NavLink } from "react-router";
import { sidebarItems } from "../constants/navigation";
import { cn } from "../lib/utils";

interface NavItemsProps {
  handleClick?: () => void;
}

export function NavItems({ handleClick }: NavItemsProps) {
  return (
    <nav className="flex flex-col gap-1 p-4">
      {sidebarItems.map(({ id, href, icon: Icon, label }) => (
        <NavLink 
          to={href} 
          key={id} 
          end={href === "/admin"}
          onClick={handleClick}
        >
          {({ isActive }) => (
            <div
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors cursor-pointer",
                "hover:bg-accent hover:text-accent-foreground",
                {
                  "bg-primary text-primary-foreground": isActive,
                }
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </div>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
