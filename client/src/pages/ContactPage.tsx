import BookingForm from "@/components/BookingForm";
import { Card } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";

export default function ContactPage() {
  return (
    <div>
      <div className="bg-primary text-primary-foreground py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">
            Book Your Appointment
          </h1>
          <p className="text-primary-foreground/90 text-lg">
            Fill out the form below and we'll get back to you within 24 hours
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <Card className="p-8">
              <h2 className="font-serif text-3xl font-bold text-primary mb-6">
                Send Us a Message
              </h2>
              <BookingForm />
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold text-lg text-foreground mb-4">
                Contact Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Phone</p>
                    <p className="text-sm text-muted-foreground" data-testid="contact-phone">
                      +91 98765 43210
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Email</p>
                    <p className="text-sm text-muted-foreground" data-testid="contact-email">
                      ayesha@mehndiart.com
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Location</p>
                    <p className="text-sm text-muted-foreground" data-testid="contact-location">
                      Mumbai, Maharashtra, India
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-lg text-foreground mb-4">
                Business Hours
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-accent mt-0.5" />
                  <div className="text-sm">
                    <p className="text-foreground font-medium">Monday - Saturday</p>
                    <p className="text-muted-foreground">10:00 AM - 8:00 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-accent mt-0.5" />
                  <div className="text-sm">
                    <p className="text-foreground font-medium">Sunday</p>
                    <p className="text-muted-foreground">By Appointment Only</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-lg text-foreground mb-4">
                Follow Us
              </h3>
              <div className="flex gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 rounded-md bg-accent/10 hover-elevate active-elevate-2"
                  data-testid="link-instagram-contact"
                >
                  <Instagram className="h-5 w-5 text-accent" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 rounded-md bg-accent/10 hover-elevate active-elevate-2"
                  data-testid="link-facebook-contact"
                >
                  <Facebook className="h-5 w-5 text-accent" />
                </a>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Follow us on social media to see our latest designs and client reviews!
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
