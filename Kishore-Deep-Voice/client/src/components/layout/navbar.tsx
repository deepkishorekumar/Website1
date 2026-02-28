import logo from "@assets/Gemini_Generated_Image_wd4qzywd4qzywd4q_1764323349511.png";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState, forwardRef, ElementRef, ComponentPropsWithoutRef } from "react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

const industries = [
  {
    title: "Healthcare",
    href: "/industries",
    description: "Streamline patient communication and administrative tasks.",
  },
  {
    title: "Finance",
    href: "/industries",
    description: "Secure, compliant, and efficient financial communication.",
  },
  {
    title: "Recruitment",
    href: "/industries",
    description: "Accelerate hiring with automated candidate screening.",
  },
  {
    title: "Home Services",
    href: "/industries",
    description: "Never miss a service request, even when on the job.",
  },
  {
    title: "Insurance",
    href: "/industries",
    description: "Handle claims and policy inquiries around the clock.",
  },
  {
    title: "Real Estate",
    href: "/industries",
    description: "Capture every lead and schedule viewings instantly.",
  },
  {
    title: "Beauty & Wellness",
    href: "/industries",
    description: "Keep your calendar full without interrupting sessions.",
  },
];

const services = [
  {
    title: "Missed Call Recovery",
    href: "/services",
    description: "Instantly answers every incoming call.",
  },
  {
    title: "No-Show Reduction",
    href: "/services",
    description: "Automated reminders cut no-shows dramatically.",
  },
  {
    title: "After-Hours Triage",
    href: "/services",
    description: "Handles all calls when the business is closed.",
  },
  {
    title: "Reactivation",
    href: "/services",
    description: "Automatically reaches out to inactive leads.",
  },
  {
    title: "Lead Qualification",
    href: "/services",
    description: "AI instantly qualifies callers by collecting key details.",
  },
  {
    title: "24/7 Customer Service",
    href: "/services",
    description: "Answers every question instantly.",
  },
];

export function Navbar() {
  const [location, setLocation] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (path: string) => {
    setLocation(path);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-3 group">
            <img 
              src={logo} 
              alt="Logo" 
              className="w-10 h-10 object-contain group-hover:scale-110 transition-transform duration-300 rounded-full bg-white p-1" 
            />
            <span className="font-display font-bold text-xl tracking-tight text-white">
              Deep <span className="text-primary">Voice</span>
            </span>
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/">
                    <a className={cn(navigationMenuTriggerStyle(), "bg-transparent text-white hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white cursor-pointer")}>
                      Home
                    </a>
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger 
                  onClick={() => handleNavClick("/industries")}
                  className="bg-transparent text-white hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white data-[state=open]:bg-white/10 data-[state=open]:text-white cursor-pointer"
                >
                  Industries
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] bg-black/90 backdrop-blur-xl border border-white/10">
                    {industries.map((item) => (
                      <ListItem
                        key={item.title}
                        title={item.title}
                        href={item.href}
                      >
                        {item.description}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger 
                  onClick={() => handleNavClick("/services")}
                  className="bg-transparent text-white hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white data-[state=open]:bg-white/10 data-[state=open]:text-white cursor-pointer"
                >
                  Services
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] bg-black/90 backdrop-blur-xl border border-white/10">
                    {services.map((item) => (
                      <ListItem
                        key={item.title}
                        title={item.title}
                        href={item.href}
                      >
                        {item.description}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/contact">
                    <a className={cn(navigationMenuTriggerStyle(), "bg-transparent text-white hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white cursor-pointer")}>
                      Contact
                    </a>
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <a href="https://cal.com/kishore-kumar-lvsjo9/my-lead-appointment" target="_blank" rel="noopener noreferrer">
            <Button className="bg-primary text-background hover:bg-primary/90 font-semibold">
              Book a Call
            </Button>
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-b border-white/10 absolute w-full p-6 flex flex-col gap-4 animate-in slide-in-from-top-5">
          <Link href="/">
            <a className="text-lg font-medium text-white transition-colors hover:text-primary" onClick={() => setIsOpen(false)}>
              Home
            </a>
          </Link>
          <Link href="/industries">
            <a className="text-lg font-medium text-white transition-colors hover:text-primary" onClick={() => setIsOpen(false)}>
              Industries
            </a>
          </Link>
          <Link href="/services">
            <a className="text-lg font-medium text-white transition-colors hover:text-primary" onClick={() => setIsOpen(false)}>
              Services
            </a>
          </Link>
          <Link href="/contact">
            <a className="text-lg font-medium text-white transition-colors hover:text-primary" onClick={() => setIsOpen(false)}>
              Contact
            </a>
          </Link>
          <a href="https://cal.com/kishore-kumar-lvsjo9/my-lead-appointment" target="_blank" rel="noopener noreferrer">
            <Button className="w-full bg-primary text-background hover:bg-primary/90 font-semibold mt-4">
              Book a Call
            </Button>
          </a>
        </div>
      )}
    </nav>
  );
}

const ListItem = forwardRef<
  ElementRef<"a">,
  ComponentPropsWithoutRef<"a">
>(({ className, title, children, href, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link href={href as string}>
          <a
            ref={ref}
            className={cn(
              "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-white/10 hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
              className
            )}
            {...props}
          >
            <div className="text-sm font-medium leading-none text-white">{title}</div>
          </a>
        </Link>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
