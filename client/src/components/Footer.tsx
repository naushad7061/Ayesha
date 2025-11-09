import { Link } from "wouter";
import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">
              Ayesha <span className="text-accent">Mehndi Art</span>
            </h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Creating beautiful traditional henna designs for your special moments. Each design tells a unique story of art and tradition.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/"
                  className="text-primary-foreground/80 hover:text-accent text-sm block hover-elevate active-elevate-2 px-2 py-1 rounded-md -ml-2" 
                  data-testid="footer-link-home"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  href="/gallery"
                  className="text-primary-foreground/80 hover:text-accent text-sm block hover-elevate active-elevate-2 px-2 py-1 rounded-md -ml-2" 
                  data-testid="footer-link-gallery"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link 
                  href="/services"
                  className="text-primary-foreground/80 hover:text-accent text-sm block hover-elevate active-elevate-2 px-2 py-1 rounded-md -ml-2" 
                  data-testid="footer-link-services"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link 
                  href="/about"
                  className="text-primary-foreground/80 hover:text-accent text-sm block hover-elevate active-elevate-2 px-2 py-1 rounded-md -ml-2" 
                  data-testid="footer-link-about"
                >
                  About
                </Link>
              </li>
              <li>
                <Link 
                  href="/contact"
                  className="text-primary-foreground/80 hover:text-accent text-sm block hover-elevate active-elevate-2 px-2 py-1 rounded-md -ml-2" 
                  data-testid="footer-link-contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Phone className="h-4 w-4 text-accent" />
                <span data-testid="text-phone">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Mail className="h-4 w-4 text-accent" />
                <span data-testid="text-email">ayesha@mehndiart.com</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-primary-foreground/80">
                <MapPin className="h-4 w-4 text-accent mt-0.5" />
                <span data-testid="text-address">Mumbai, Maharashtra, India</span>
              </li>
            </ul>

            <div className="flex gap-3 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-elevate active-elevate-2 p-2 rounded-md"
                data-testid="link-instagram"
              >
                <Instagram className="h-5 w-5 text-primary-foreground/80 hover:text-accent" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-elevate active-elevate-2 p-2 rounded-md"
                data-testid="link-facebook"
              >
                <Facebook className="h-5 w-5 text-primary-foreground/80 hover:text-accent" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-sm text-primary-foreground/60">
          <p className="mb-2">© {new Date().getFullYear()} Ayesha Mehndi Art. All rights reserved.</p>
          <p className="text-xs">
            Designed & Developed by{" "}
            <a
              href="https://shadnet.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline font-medium"
              data-testid="link-shadnet"
            >
              Shadnet
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
