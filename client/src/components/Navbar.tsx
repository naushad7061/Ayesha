import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => location === path;

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-accent/20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link 
            href="/" 
            className="font-serif text-2xl font-bold text-primary hover-elevate active-elevate-2 px-2 py-1 rounded-md" 
            data-testid="link-home"
          >
            Ayesha <span className="text-accent">Mehndi Art</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                href={link.path}
                className={`text-sm font-medium transition-colors hover-elevate active-elevate-2 px-3 py-2 rounded-md ${
                  isActive(link.path)
                    ? "text-accent font-semibold"
                    : "text-foreground"
                }`}
                data-testid={`link-${link.name.toLowerCase()}`}
              >
                {link.name}
              </Link>
            ))}
            <Link href="/contact">
              <Button variant="default" size="sm" data-testid="button-book-appointment">
                Book Appointment
              </Button>
            </Link>
            <ThemeToggle />
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            data-testid="button-mobile-menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-accent/20 bg-background">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                href={link.path}
                className={`block text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md ${
                  isActive(link.path)
                    ? "text-accent font-semibold"
                    : "text-foreground"
                }`}
                onClick={() => setIsOpen(false)}
                data-testid={`mobile-link-${link.name.toLowerCase()}`}
              >
                {link.name}
              </Link>
            ))}
            <Link href="/contact">
              <Button
                variant="default"
                className="w-full"
                onClick={() => setIsOpen(false)}
                data-testid="mobile-button-book"
              >
                Book Appointment
              </Button>
            </Link>
            <div className="flex justify-center pt-2">
              <ThemeToggle />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
