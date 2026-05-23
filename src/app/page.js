import HeroSection from "./components/HeroSection";
import SpecialSection from "./components/SpecialSection";
import TestimonialSection from "./components/TestimonialSection";
import AboutSection from "./components/AboutSection";

import "./css/pages/main.hero.css";
import "./css/pages/main.special.css";
import "./css/pages/main.testimonial.css";
import "./css/pages/main.about.css";

export default function Home() {
  return (
    <>
      <HeroSection />
      <SpecialSection />
      <TestimonialSection />
      <AboutSection id="about" />
    </>
  );
}
