import TestimonialCard from "../TestimonialCard";

export default function TestimonialCardExample() {
  return (
    <div className="p-8 max-w-md">
      <TestimonialCard
        name="Priya Sharma"
        event="Wedding, December 2024"
        testimonial="Ayesha's mehndi work is absolutely stunning! The intricate details and perfect application made my wedding day even more special. Highly recommended!"
        rating={5}
      />
    </div>
  );
}
