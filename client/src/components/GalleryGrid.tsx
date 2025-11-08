import { useState } from "react";
import { Button } from "@/components/ui/button";
import ImageLightbox from "@/components/ImageLightbox";

interface GalleryImage {
  id: string;
  src: string;
  category: string;
  alt: string;
}

interface GalleryGridProps {
  images: GalleryImage[];
}

export default function GalleryGrid({ images }: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const categories = ["All", "Bridal", "Traditional", "Arabic", "Modern"];

  const filteredImages = selectedCategory === "All"
    ? images
    : images.filter((img) => img.category === selectedCategory);

  const handleImageClick = (src: string, index: number) => {
    setLightboxImage(src);
    setLightboxIndex(index);
  };

  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-2 justify-center mb-8">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            onClick={() => setSelectedCategory(category)}
            data-testid={`button-filter-${category.toLowerCase()}`}
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredImages.map((image, index) => (
          <div
            key={image.id}
            className="aspect-square overflow-hidden rounded-md cursor-pointer hover-elevate active-elevate-2"
            onClick={() => handleImageClick(image.src, index)}
            data-testid={`image-gallery-${image.id}`}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
        ))}
      </div>

      {lightboxImage && (
        <ImageLightbox
          images={filteredImages.map((img) => img.src)}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxImage(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}
