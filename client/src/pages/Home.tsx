import { Link } from "wouter";
import Hero from "@/components/Hero";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import TestimonialCard from "@/components/TestimonialCard";
import heroImage from "@assets/generated_images/Bridal_mehndi_hero_image_9ba86c88.png";
import bridalImage from "@assets/generated_images/Bridal_mehndi_full_design_15bed662.png";
import traditionalImage from "@assets/generated_images/Traditional_mehndi_design_ee495672.png";
import arabicImage from "@assets/generated_images/Arabic_mehndi_style_6ee349a5.png";
import modernImage from "@assets/generated_images/Modern_mehndi_design_1dcf5485.png";

export default function Home() {
  const featuredWorks = [
    { id: 1, image: bridalImage, title: "Bridal Mehndi", category: "Wedding" },
    { id: 2, image: traditionalImage, title: "Traditional Design", category: "Festival" },
    { id: 3, image: arabicImage, title: "Arabic Style", category: "Party" },
    { id: 4, image: modernImage, title: "Modern Fusion", category: "Contemporary" },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      event: "Wedding, December 2024",
      testimonial: "Ayesha's mehndi work is absolutely stunning! The intricate details and perfect application made my wedding day even more special.",
      rating: 5,
    },
    {
      name: "Neha Patel",
      event: "Engagement, November 2024",
      testimonial: "Beautiful Arabic designs with a modern touch. The henna color was rich and lasted for weeks. Highly professional service!",
      rating: 5,
    },
    {
      name: "Ananya Reddy",
      event: "Diwali Celebration, October 2024",
      testimonial: "Perfect traditional mehndi for our family celebration. Ayesha understood exactly what we wanted and delivered beyond expectations.",
      rating: 5,
    },
  ];

  return (
    <div>
      <Hero
        image={heroImage}
        title="Ayesha Mehndi Art"
        subtitle="Traditional Henna Artistry for Your Special Occasions"
      />

      <section className="py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
              Featured Work
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our stunning collection of mehndi designs, each crafted with precision and passion
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {featuredWorks.map((work) => (
              <div
                key={work.id}
                className="group relative aspect-square overflow-hidden rounded-md hover-elevate active-elevate-2 cursor-pointer"
                data-testid={`featured-work-${work.id}`}
              >
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-semibold text-lg">{work.title}</h3>
                    <p className="text-white/80 text-sm">{work.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/gallery">
              <Button variant="default" size="lg" data-testid="button-explore-portfolio">
                Explore Full Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={traditionalImage}
                alt="Traditional Mehndi"
                className="rounded-lg shadow-lg"
              />
            </div>
            <div>
              <h2 className="font-serif text-4xl font-bold text-primary mb-4">
                Why Choose Us?
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                With years of experience in traditional and contemporary mehndi artistry, we bring your vision to life with intricate designs and premium quality henna.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <span className="text-accent text-xl mt-0.5">✓</span>
                  <span className="text-foreground">Professional mehndi artist with 8+ years experience</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent text-xl mt-0.5">✓</span>
                  <span className="text-foreground">Premium quality natural henna for rich, long-lasting color</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent text-xl mt-0.5">✓</span>
                  <span className="text-foreground">Customized designs tailored to your preferences</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent text-xl mt-0.5">✓</span>
                  <span className="text-foreground">Flexible booking and punctual service</span>
                </li>
              </ul>
              <Link href="/about">
                <Button variant="outline" data-testid="button-learn-more">
                  Learn More About Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
              What Our Clients Say
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Read testimonials from our happy clients who trusted us for their special occasions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Ready to Book Your Appointment?
          </h2>
          <p className="text-primary-foreground/80 mb-8 text-lg">
            Let's create beautiful mehndi designs for your special day. Get in touch with us today!
          </p>
          <Link href="/contact">
            <Button
              variant="outline"
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 border-primary-foreground"
              data-testid="button-book-now-cta"
            >
              Book Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
