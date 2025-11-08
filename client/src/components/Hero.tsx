import { Link } from "wouter";
import { Button } from "@/components/ui/button";

interface HeroProps {
  image: string;
  title: string;
  subtitle: string;
  showCTA?: boolean;
}

export default function Hero({ image, title, subtitle, showCTA = true }: HeroProps) {
  return (
    <div className="relative h-[80vh] min-h-[600px] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
      
      <div className="relative h-full flex items-center justify-center px-4">
        <div className="text-center max-w-4xl">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4" data-testid="text-hero-title">
            {title}
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 font-light" data-testid="text-hero-subtitle">
            {subtitle}
          </p>
          
          {showCTA && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/gallery">
                <Button
                  variant="outline"
                  size="lg"
                  className="bg-white/10 backdrop-blur border-white/30 text-white hover:bg-white/20"
                  data-testid="button-view-gallery"
                >
                  View Gallery
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="default"
                  size="lg"
                  data-testid="button-book-now"
                >
                  Book Appointment
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
    </div>
  );
}
