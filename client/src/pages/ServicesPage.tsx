import ServiceCard from "@/components/ServiceCard";
import bridalImage from "@assets/generated_images/Bridal_mehndi_full_design_15bed662.png";
import traditionalImage from "@assets/generated_images/Traditional_mehndi_design_ee495672.png";
import arabicImage from "@assets/generated_images/Arabic_mehndi_style_6ee349a5.png";
import modernImage from "@assets/generated_images/Modern_mehndi_design_1dcf5485.png";

export default function ServicesPage() {
  const services = [
    {
      title: "Bridal Mehndi",
      description: "Elaborate and intricate designs for the bride, covering full hands and feet with traditional motifs, personalized elements, and hidden names. Perfect for making your wedding day unforgettable.",
      duration: "4-6 hours",
      price: "Starting from ₹5,000",
      features: [
        "Full hands and feet coverage",
        "Personalized design elements with names",
        "Traditional and modern fusion patterns",
        "Premium quality natural henna",
        "Complimentary touch-up service",
      ],
      image: bridalImage,
      imagePosition: "left" as const,
    },
    {
      title: "Traditional Mehndi",
      description: "Classic Indian mehndi designs featuring paisley, peacock, floral, and mandala patterns. Perfect for festivals, ceremonies, and traditional celebrations.",
      duration: "2-3 hours",
      price: "Starting from ₹2,000",
      features: [
        "Traditional paisley and floral motifs",
        "Mandala and peacock designs",
        "Medium to full coverage options",
        "Natural henna with rich color",
        "Suitable for all occasions",
      ],
      image: traditionalImage,
      imagePosition: "right" as const,
    },
    {
      title: "Arabic Mehndi",
      description: "Bold and flowing Arabic style designs with large floral motifs and open spaces. Modern, elegant, and perfect for contemporary celebrations.",
      duration: "1.5-2.5 hours",
      price: "Starting from ₹1,500",
      features: [
        "Bold flowing vine patterns",
        "Large floral and leaf motifs",
        "Minimal coverage with maximum impact",
        "Quick application time",
        "Contemporary and elegant look",
      ],
      image: arabicImage,
      imagePosition: "left" as const,
    },
    {
      title: "Modern Minimalist",
      description: "Contemporary mehndi designs with clean lines, geometric patterns, and negative space. Perfect for modern brides and fashion-forward individuals.",
      duration: "1-2 hours",
      price: "Starting from ₹1,200",
      features: [
        "Minimalist geometric patterns",
        "Clean lines and negative space",
        "Delicate finger and wrist designs",
        "Contemporary fusion style",
        "Quick and elegant application",
      ],
      image: modernImage,
      imagePosition: "right" as const,
    },
  ];

  return (
    <div>
      <div className="bg-primary text-primary-foreground py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">
            Our Services
          </h1>
          <p className="text-primary-foreground/90 text-lg">
            Choose from our range of mehndi packages designed for every occasion and style
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16 space-y-12">
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>

      <div className="bg-muted/30 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-4">
            Custom Packages Available
          </h2>
          <p className="text-muted-foreground mb-6">
            Need something special? We offer customized mehndi packages tailored to your specific requirements. Contact us to discuss your needs and get a personalized quote.
          </p>
        </div>
      </div>
    </div>
  );
}
