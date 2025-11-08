import ServiceCard from "../ServiceCard";
import bridalImage from "@assets/generated_images/Bridal_mehndi_full_design_15bed662.png";

export default function ServiceCardExample() {
  return (
    <div className="p-8">
      <ServiceCard
        title="Bridal Mehndi"
        description="Elaborate and intricate designs for the bride, covering full hands and feet with traditional motifs and personalized elements."
        duration="4-6 hours"
        price="Starting from ₹5,000"
        features={[
          "Full hands and feet coverage",
          "Personalized design elements",
          "Traditional and modern fusion",
          "Premium quality henna",
        ]}
        image={bridalImage}
      />
    </div>
  );
}
