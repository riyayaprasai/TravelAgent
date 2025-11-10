// @ts-nocheck
import { Link } from "react-router";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { NavItems } from "./NavItems";
import { Menu, Plane } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

export function MobileSidebar() {
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen(false);
  };

  return (
    <div className="lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[270px] p-0">
          <div className="flex flex-col h-full">
            <div className="h-16 border-b flex items-center px-6 gap-2">
              <Link to="/" className="flex items-center gap-2" onClick={handleClick}>
                <Plane className="h-5 w-5" />
                <h2>TripGen AI</h2>
              </Link>
            </div>
            
            <NavItems handleClick={handleClick} />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
