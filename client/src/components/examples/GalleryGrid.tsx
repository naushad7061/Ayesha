import GalleryGrid from "../GalleryGrid";
import bridalImage1 from "@assets/generated_images/Bridal_mehndi_full_design_15bed662.png";
import bridalImage2 from "@assets/generated_images/Bridal_feet_mehndi_7743a8d3.png";
import bridalImage3 from "@assets/generated_images/Bridal_special_mehndi_fef634c7.png";
import traditionalImage from "@assets/generated_images/Traditional_mehndi_design_ee495672.png";
import arabicImage from "@assets/generated_images/Arabic_mehndi_style_6ee349a5.png";
import modernImage from "@assets/generated_images/Modern_mehndi_design_1dcf5485.png";
import fingerImage from "@assets/generated_images/Finger_mehndi_design_a89896ac.png";
import backHandImage from "@assets/generated_images/Back_hand_mehndi_133e16f4.png";

const mockImages = [
  { id: "1", src: bridalImage1, category: "Bridal", alt: "Bridal Mehndi Design" },
  { id: "2", src: traditionalImage, category: "Traditional", alt: "Traditional Mehndi" },
  { id: "3", src: arabicImage, category: "Arabic", alt: "Arabic Style Mehndi" },
  { id: "4", src: modernImage, category: "Modern", alt: "Modern Mehndi Design" },
  { id: "5", src: bridalImage2, category: "Bridal", alt: "Bridal Feet Mehndi" },
  { id: "6", src: fingerImage, category: "Modern", alt: "Finger Mehndi Design" },
  { id: "7", src: backHandImage, category: "Traditional", alt: "Back Hand Mehndi" },
  { id: "8", src: bridalImage3, category: "Bridal", alt: "Special Bridal Mehndi" },
];

export default function GalleryGridExample() {
  return (
    <div className="p-8">
      <GalleryGrid images={mockImages} />
    </div>
  );
}
