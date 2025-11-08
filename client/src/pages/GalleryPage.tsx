import GalleryGrid from "@/components/GalleryGrid";
import bridalImage1 from "@assets/generated_images/Bridal_mehndi_full_design_15bed662.png";
import bridalImage2 from "@assets/generated_images/Bridal_feet_mehndi_7743a8d3.png";
import bridalImage3 from "@assets/generated_images/Bridal_special_mehndi_fef634c7.png";
import traditionalImage from "@assets/generated_images/Traditional_mehndi_design_ee495672.png";
import arabicImage from "@assets/generated_images/Arabic_mehndi_style_6ee349a5.png";
import modernImage from "@assets/generated_images/Modern_mehndi_design_1dcf5485.png";
import fingerImage from "@assets/generated_images/Finger_mehndi_design_a89896ac.png";
import backHandImage from "@assets/generated_images/Back_hand_mehndi_133e16f4.png";
import heroImage from "@assets/generated_images/Bridal_mehndi_hero_image_9ba86c88.png";

export default function GalleryPage() {
  const galleryImages = [
    { id: "1", src: bridalImage1, category: "Bridal", alt: "Elaborate bridal mehndi design" },
    { id: "2", src: traditionalImage, category: "Traditional", alt: "Traditional mehndi patterns" },
    { id: "3", src: arabicImage, category: "Arabic", alt: "Arabic style mehndi design" },
    { id: "4", src: modernImage, category: "Modern", alt: "Modern minimalist mehndi" },
    { id: "5", src: bridalImage2, category: "Bridal", alt: "Bridal feet mehndi design" },
    { id: "6", src: fingerImage, category: "Modern", alt: "Delicate finger mehndi" },
    { id: "7", src: backHandImage, category: "Traditional", alt: "Back hand mandala design" },
    { id: "8", src: bridalImage3, category: "Bridal", alt: "Special bridal mehndi with names" },
    { id: "9", src: heroImage, category: "Bridal", alt: "Intricate bridal hands mehndi" },
    { id: "10", src: traditionalImage, category: "Traditional", alt: "Traditional paisley mehndi" },
    { id: "11", src: arabicImage, category: "Arabic", alt: "Bold Arabic mehndi design" },
    { id: "12", src: modernImage, category: "Modern", alt: "Contemporary fusion mehndi" },
  ];

  return (
    <div>
      <div className="bg-primary text-primary-foreground py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">
            Our Gallery
          </h1>
          <p className="text-primary-foreground/90 text-lg">
            Browse through our collection of stunning mehndi designs across different styles and occasions
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <GalleryGrid images={galleryImages} />
      </div>
    </div>
  );
}
