import FadeIn from "./FadeIn";
import { useSiteSection } from "@/hooks/useSiteSection";

interface ServiceItem {
  num: string;
  name: string;
  desc: string;
}

const SERVICES_FALLBACK = {
  heading: "Services",
  items: [
    { num: "01", name: "VIDEO EDITING", desc: "Video Editing Cinematic cuts, smooth transitions, and color-graded storytelling — crafted frame by frame to match your brand's voice. From short-form reels to long-form content, every edit is built to stop the scroll and drive results. Ideal for: Social media, ads, YouTube, brand films & more." },
    { num: "02", name: "Rendering", desc: "High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life." },
    { num: "03", name: "Motion Design", desc: "Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences." },
    { num: "04", name: "Branding", desc: "Crafting cohesive visual identities — from logos to full brand systems — that communicate a clear and memorable presence." },
    { num: "05", name: "Web Design", desc: "Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience." },
  ] as ServiceItem[],
};

const ServicesSectionJack = () => {
  const { content: c } = useSiteSection("services", SERVICES_FALLBACK);
  const services = c.items || [];

  return (
    <section
      id="services"
      className="px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] relative z-10"
      style={{ background: "#FFFFFF", color: "#0C0C0C" }}
    >
      <h2
        className="font-black uppercase text-center mb-16 sm:mb-20 md:mb-28"
        style={{ color: "#0C0C0C", fontSize: "clamp(3rem, 12vw, 160px)", lineHeight: 1 }}
      >
        {c.heading}
      </h2>

      <div className="max-w-5xl mx-auto">
        {services.map((s, i) => (
          <FadeIn key={`${s.num}-${i}`} delay={i * 0.1} y={30}>
            <div
              className="flex items-start gap-6 sm:gap-10 py-8 sm:py-10 md:py-12"
              style={{ borderTop: "1px solid rgba(12, 12, 12, 0.15)", borderBottom: i === services.length - 1 ? "1px solid rgba(12, 12, 12, 0.15)" : "none" }}
            >
              <span className="font-black" style={{ color: "#0C0C0C", fontSize: "clamp(3rem, 10vw, 140px)", lineHeight: 1 }}>
                {s.num}
              </span>
              <div className="flex flex-col gap-3 pt-2">
                <h3 className="font-medium uppercase" style={{ fontSize: "clamp(1rem, 2.2vw, 2.1rem)", lineHeight: 1.1 }}>
                  {s.name}
                </h3>
                <p className="font-light leading-relaxed max-w-2xl" style={{ fontSize: "clamp(0.85rem, 1.6vw, 1.25rem)", opacity: 0.6 }}>
                  {s.desc}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default ServicesSectionJack;
