import { Card } from "@/components/ui/card";
import artistImage from "@assets/generated_images/Mehndi_artist_at_work_39b255cd.png";
import { Award, Heart, Users, Clock } from "lucide-react";

export default function AboutPage() {
  const stats = [
    { icon: Users, label: "Happy Clients", value: "500+" },
    { icon: Clock, label: "Years Experience", value: "8+" },
    { icon: Award, label: "Awards Won", value: "15+" },
    { icon: Heart, label: "5-Star Reviews", value: "200+" },
  ];

  const journey = [
    {
      year: "2016",
      title: "Passion to Profession",
      description: "Started professional mehndi artistry journey, turning childhood passion into a career.",
    },
    {
      year: "2018",
      title: "First Award",
      description: "Won Best Bridal Mehndi Artist award at the Mumbai Wedding Exhibition.",
    },
    {
      year: "2020",
      title: "Expanded Services",
      description: "Introduced Arabic and modern fusion styles to cater to diverse client preferences.",
    },
    {
      year: "2024",
      title: "Community Recognition",
      description: "Served over 500 happy clients with 200+ five-star reviews and growing.",
    },
  ];

  return (
    <div>
      <div className="bg-primary text-primary-foreground py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">
            About Ayesha
          </h1>
          <p className="text-primary-foreground/90 text-lg">
            The artist behind the beautiful mehndi designs
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <img
              src={artistImage}
              alt="Ayesha at work"
              className="rounded-lg shadow-lg"
            />
          </div>
          <div>
            <h2 className="font-serif text-4xl font-bold text-primary mb-6">
              My Story
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Hello! I'm Ayesha, a passionate mehndi artist based in Mumbai. My journey with henna began in childhood, watching my grandmother create beautiful designs during family celebrations. What started as fascination soon became a lifelong passion.
              </p>
              <p>
                With over 8 years of professional experience, I've had the privilege of being part of countless special moments – from intimate family gatherings to grand weddings. Each design I create is a unique blend of traditional artistry and personal touch.
              </p>
              <p>
                I believe that mehndi is more than just body art; it's a celebration of culture, tradition, and joy. My commitment is to make every client feel special and ensure their mehndi experience is memorable.
              </p>
              <p>
                I use only premium quality natural henna to ensure rich color and skin safety. Every design is customized to reflect your personality and the significance of your occasion.
              </p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 text-center hover-elevate">
              <stat.icon className="h-10 w-10 text-accent mx-auto mb-3" />
              <div className="text-3xl font-bold text-primary mb-1" data-testid={`stat-value-${index}`}>
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground" data-testid={`stat-label-${index}`}>
                {stat.label}
              </div>
            </Card>
          ))}
        </div>

        <div className="mb-20">
          <h2 className="font-serif text-4xl font-bold text-primary text-center mb-12">
            My Journey
          </h2>
          <div className="space-y-8">
            {journey.map((milestone, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center">
                    <span className="text-accent font-bold text-lg">{milestone.year}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Card className="p-8 bg-muted/30">
          <h2 className="font-serif text-3xl font-bold text-primary text-center mb-6">
            My Promise to You
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <span className="text-accent text-2xl mt-1">✓</span>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Premium Quality</h3>
                <p className="text-sm text-muted-foreground">
                  Only the finest natural henna for rich, long-lasting color and safe application
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-accent text-2xl mt-1">✓</span>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Personalized Designs</h3>
                <p className="text-sm text-muted-foreground">
                  Every design is customized to match your style and occasion
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-accent text-2xl mt-1">✓</span>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Punctuality</h3>
                <p className="text-sm text-muted-foreground">
                  Respect for your time with prompt arrival and efficient service
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-accent text-2xl mt-1">✓</span>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Customer Satisfaction</h3>
                <p className="text-sm text-muted-foreground">
                  Your happiness is my priority, with dedicated support throughout
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
