import CourseInfo from "./components/templates/CourseInfo/CourseInfo";
import FAQ from "./components/templates/Faq/Faq";
import Features from "./components/templates/Features/Features";
import HeroSection from "./components/templates/HeroSection";
import Testimonials from "./components/templates/Testimonials/Testimonials";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50">
      <HeroSection />
      <CourseInfo />
      <Features />
      <Testimonials />
      <FAQ />
    </div>
  );
}
