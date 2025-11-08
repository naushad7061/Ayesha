import { Card } from "@/components/ui/card";
import { Quote } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  event: string;
  testimonial: string;
  rating?: number;
}

export default function TestimonialCard({
  name,
  event,
  testimonial,
  rating = 5,
}: TestimonialCardProps) {
  return (
    <Card className="p-6 hover-elevate">
      <Quote className="h-8 w-8 text-accent mb-4" />
      
      <p className="text-foreground mb-4 leading-relaxed" data-testid="text-testimonial">
        {testimonial}
      </p>

      <div className="flex gap-1 mb-3">
        {Array.from({ length: rating }).map((_, i) => (
          <span key={i} className="text-accent text-lg">★</span>
        ))}
      </div>

      <div>
        <p className="font-semibold text-foreground" data-testid="text-testimonial-name">
          {name}
        </p>
        <p className="text-sm text-muted-foreground" data-testid="text-testimonial-event">
          {event}
        </p>
      </div>
    </Card>
  );
}
