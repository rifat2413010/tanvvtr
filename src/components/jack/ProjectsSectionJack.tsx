import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import FadeIn from "./FadeIn";
import LiveProjectButton from "./LiveProjectButton";
import VideoPlayer from "../VideoPlayer";

interface PortfolioItem {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  video_url: string | null;
  thumbnail_url: string | null;
  project_url: string | null;
  category: string | null;
  type: string | null;
  display_order: number;
}

interface PortfolioCategory {
  id: string;
  name: string;
  display_order: number;
}

const videosFirst = (portfolioItems: PortfolioItem[]) =>
  [...portfolioItems].sort((a, b) => {
    const typeOrder = Number(b.type === "video") - Number(a.type === "video");
    return typeOrder || a.display_order - b.display_order;
  });

const Card = ({
  item,
  index,
  total,
  onClick,
}: {
  item: PortfolioItem;
  index: number;
  total: number;
  onClick: () => void;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  const num = String(index + 1).padStart(2, "0");
  const heroImg = item.thumbnail_url || item.image_url;
  

  return (
    <div
      ref={ref}
      className="sticky"
      style={{ top: `${80 + index * 24}px`, marginBottom: index === total - 1 ? 0 : "2rem" }}
    >
      <motion.article
        style={{ scale }}
        className="w-full max-w-6xl mx-auto border-2 border-[#D7E2EA] p-4 sm:p-6 md:p-8 rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-[#0C0C0C]"
      >
        <div className="flex items-center justify-between gap-4 mb-4 md:mb-6 flex-wrap">
          <div className="flex items-end gap-4 md:gap-6 flex-wrap">
            <span className="hero-heading font-black" style={{ fontSize: "clamp(3rem, 9vw, 120px)", lineHeight: 0.85 }}>
              {num}
            </span>
            <div className="flex flex-col gap-1 pb-2">
              <span className="text-[#D7E2EA]/60 uppercase tracking-widest text-xs sm:text-sm">
                {item.category || "Project"}
              </span>
              <h3 className="text-[#D7E2EA] font-medium uppercase" style={{ fontSize: "clamp(1.1rem, 2.2vw, 2rem)", lineHeight: 1.1 }}>
                {item.title}
              </h3>
            </div>
          </div>
          {item.project_url ? (
            <LiveProjectButton href={item.project_url} />
          ) : (
            <LiveProjectButton onClick={onClick} label={item.type === "video" ? "Watch" : "View"} />
          )}
        </div>

        <button onClick={onClick} className="w-full block text-left">
          <img
            src={heroImg}
            alt={item.title}
            className="w-full h-auto object-contain rounded-[30px] sm:rounded-[40px] md:rounded-[50px] bg-black"
            loading="lazy"
          />
          {item.description && (
            <p className="mt-4 text-[#D7E2EA]/70 text-sm sm:text-base max-w-3xl">
              {item.description}
            </p>
          )}
        </button>
      </motion.article>
    </div>
  );
};

const ProjectsSectionJack = () => {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [categories, setCategories] = useState<PortfolioCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedVideo, setSelectedVideo] = useState<PortfolioItem | null>(null);
  const [selectedImage, setSelectedImage] = useState<PortfolioItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [pRes, cRes] = await Promise.all([
        supabase.from("portfolio_items").select("*").order("display_order", { ascending: true }),
        supabase.from("portfolio_categories").select("*").order("display_order", { ascending: true }),
      ]);
      if (pRes.data) setItems(videosFirst(pRes.data as PortfolioItem[]));
      if (cRes.data) setCategories(cRes.data as PortfolioCategory[]);
      setLoading(false);
    })();
  }, []);

  const filtered = selectedCategory === "All" ? items : items.filter((i) => i.category === selectedCategory);

  const handleClick = (item: PortfolioItem) => {
    if (item.type === "video" && item.video_url) setSelectedVideo(item);
    else if (item.project_url) window.open(item.project_url, "_blank");
    else if (item.image_url) setSelectedImage(item);
  };

  return (
    <section
      id="portfolio"
      className="px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-32 -mt-10 sm:-mt-12 md:-mt-14 relative z-20 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] overflow-hidden"
      style={{ background: "#0C0C0C" }}
    >
      <FadeIn y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-10 md:mb-16"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          Project
        </h2>
      </FadeIn>

      {/* Category filter */}
      {categories.length > 0 && (
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setSelectedCategory("All")}
            className={`px-6 py-2 rounded-full font-medium uppercase tracking-widest text-sm border-2 transition-colors ${
              selectedCategory === "All" ? "bg-[#D7E2EA] text-[#0C0C0C] border-[#D7E2EA]" : "border-[#D7E2EA] text-[#D7E2EA] hover:bg-[#D7E2EA]/10"
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.name)}
              className={`px-6 py-2 rounded-full font-medium uppercase tracking-widest text-sm border-2 transition-colors ${
                selectedCategory === c.name ? "bg-[#D7E2EA] text-[#0C0C0C] border-[#D7E2EA]" : "border-[#D7E2EA] text-[#D7E2EA] hover:bg-[#D7E2EA]/10"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="text-center text-[#D7E2EA]/60 py-20">Loading projects…</div>
      ) : filtered.length === 0 ? (
        <div className="text-center text-[#D7E2EA]/60 py-20">No projects yet.</div>
      ) : (
        <>
          {/* Desktop: 2-column grid */}
          <div className="hidden lg:grid grid-cols-2 gap-8 max-w-7xl mx-auto">
            {filtered.map((item, i) => {
              const num = String(i + 1).padStart(2, "0");
              const heroImg = item.thumbnail_url || item.image_url;
              return (
                <article
                  key={item.id}
                  className="border-2 border-[#D7E2EA] p-6 rounded-[40px] bg-[#0C0C0C] flex flex-col"
                >
                  <div className="flex items-center justify-between gap-4 mb-4 flex-wrap">
                    <div className="flex items-end gap-4 flex-wrap">
                      <span className="hero-heading font-black" style={{ fontSize: "clamp(2.5rem, 5vw, 80px)", lineHeight: 0.85 }}>
                        {num}
                      </span>
                      <div className="flex flex-col gap-1 pb-2">
                        <span className="text-[#D7E2EA]/60 uppercase tracking-widest text-xs">
                          {item.category || "Project"}
                        </span>
                        <h3 className="text-[#D7E2EA] font-medium uppercase" style={{ fontSize: "clamp(1rem, 1.4vw, 1.5rem)", lineHeight: 1.1 }}>
                          {item.title}
                        </h3>
                      </div>
                    </div>
                    {item.project_url ? (
                      <LiveProjectButton href={item.project_url} />
                    ) : (
                      <LiveProjectButton onClick={() => handleClick(item)} label={item.type === "video" ? "Watch" : "View"} />
                    )}
                  </div>
                  <button onClick={() => handleClick(item)} className="w-full block text-left">
                    <img
                      src={heroImg}
                      alt={item.title}
                      className="w-full h-auto object-contain rounded-[30px] bg-black"
                      loading="lazy"
                    />
                    {item.description && (
                      <p className="mt-4 text-[#D7E2EA]/70 text-sm">
                        {item.description}
                      </p>
                    )}
                  </button>
                </article>
              );
            })}
          </div>

          {/* Mobile/Tablet: original sticky stack */}
          <div className="relative lg:hidden">
            {filtered.map((item, i) => (
              <Card key={item.id} item={item} index={i} total={filtered.length} onClick={() => handleClick(item)} />
            ))}
          </div>
        </>
      )}

      {/* Video modal */}
      {selectedVideo?.video_url && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg"
          onClick={() => setSelectedVideo(null)}
        >
          <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <VideoPlayer
              src={selectedVideo.video_url}
              poster={selectedVideo.thumbnail_url || undefined}
              title={selectedVideo.title}
              className="w-full max-h-[80vh] rounded-2xl"
            />
            <button
              onClick={() => setSelectedVideo(null)}
              className="mt-4 mx-auto block px-6 py-2 rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Image modal */}
      {selectedImage?.image_url && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage.image_url}
            alt={selectedImage.title}
            className="max-w-full max-h-[85vh] object-contain rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default ProjectsSectionJack;
