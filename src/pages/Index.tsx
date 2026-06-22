import HeroSectionJack from "@/components/jack/HeroSectionJack";
import MarqueeSection from "@/components/jack/MarqueeSection";
import AboutSectionJack from "@/components/jack/AboutSectionJack";
import ServicesSectionJack from "@/components/jack/ServicesSectionJack";
import ProjectsSectionJack from "@/components/jack/ProjectsSectionJack";
import ContactSectionJack from "@/components/jack/ContactSectionJack";

const Index = () => {
  return (
    <main
      className="min-h-screen relative"
      style={{ background: "#0C0C0C", overflowX: "clip", fontFamily: "'Kanit', sans-serif" }}
    >
      <HeroSectionJack />
      <MarqueeSection />
      <AboutSectionJack />
      <ServicesSectionJack />
      <ProjectsSectionJack />
      <ContactSectionJack />
    </main>
  );
};

export default Index;
