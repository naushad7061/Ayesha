import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ServiceCardProps {
  title: string;
  description: string;
  duration: string;
  price: string;
  features: string[];
  image: string;
  imagePosition?: "left" | "right";
}

export default function ServiceCard({
  title,
  description,
  duration,
  price,
  features,
  image,
  imagePosition = "left",
}: ServiceCardProps) {
  return (
    <Card className="overflow-hidden p-0">
      <div className={`grid md:grid-cols-2 gap-0 ${imagePosition === "right" ? "md:grid-flow-dense" : ""}`}>
        <div className={imagePosition === "right" ? "md:col-start-2" : ""}>
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover min-h-[300px]"
            data-testid={`image-service-${title.toLowerCase().replace(/\s+/g, "-")}`}
          />
        </div>
        
        <div className="p-8 flex flex-col justify-center">
          <h3 className="font-serif text-3xl font-bold text-primary mb-3" data-testid={`text-service-title-${title.toLowerCase().replace(/\s+/g, "-")}`}>
            {title}
          </h3>
          <p className="text-muted-foreground mb-4" data-testid="text-service-description">
            {description}
          </p>
          
          <div className="flex gap-6 mb-4 text-sm">
            <div>
              <span className="font-medium text-foreground">Duration:</span>{" "}
              <span className="text-muted-foreground" data-testid="text-service-duration">{duration}</span>
            </div>
            <div>
              <span className="font-medium text-foreground">Price:</span>{" "}
              <span className="text-accent font-semibold" data-testid="text-service-price">{price}</span>
            </div>
          </div>

          <ul className="space-y-2 mb-6">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start gap-2 text-sm">
                <span className="text-accent mt-1">✓</span>
                <span className="text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>

          <Link href="/contact">
            <Button variant="default" data-testid="button-book-service">
              Book This Package
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
