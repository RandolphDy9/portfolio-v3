import Carousel from "@/components/Carousel";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import ProjectHighlights from "@/components/ProjectHighlights";
import Stats from "@/components/Stats";
import Testimonial from "@/components/Testimonial";

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <Features />
      <ProjectHighlights />
      <Carousel />
      <Testimonial />
      <Stats />
    </main>
  );
}
