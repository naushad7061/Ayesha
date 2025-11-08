import { useState } from "react";
import ImageLightbox from "../ImageLightbox";
import { Button } from "@/components/ui/button";
import image1 from "@assets/generated_images/Bridal_mehndi_full_design_15bed662.png";
import image2 from "@assets/generated_images/Traditional_mehndi_design_ee495672.png";
import image3 from "@assets/generated_images/Arabic_mehndi_style_6ee349a5.png";

const mockImages = [image1, image2, image3];

export default function ImageLightboxExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div className="p-8">
      <Button onClick={() => setIsOpen(true)}>Open Lightbox</Button>
      {isOpen && (
        <ImageLightbox
          images={mockImages}
          currentIndex={currentIndex}
          onClose={() => setIsOpen(false)}
          onNavigate={setCurrentIndex}
        />
      )}
    </div>
  );
}
