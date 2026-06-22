import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import VideoPlayer from "../VideoPlayer";

interface PortfolioItem {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  video_url: string | null;
  thumbnail_url: string | null;
  project_url: string | null;
  type: string | null;
  display_order: number;
}

const videosFirst = (portfolioItems: PortfolioItem[]) =>
  [...portfolioItems].sort((a, b) => {
    const typeOrder = Number(b.type === "video") - Number(a.type === "video");
    return typeOrder || a.display_order - b.display_order;
  });

const Tile = ({ item, onClick }: { item: PortfolioItem; onClick: () => void }) => {
  const src = item.thumbnail_url || item.image_url;
  return (
    <button
      onClick={onClick}
      className="group relative rounded-2xl overflow-hidden flex-shrink-0 transition-transform duration-500 hover:scale-[1.03] bg-black"
      style={{ height: "clamp(180px, 32vh, 320px)" }}
    >
      <img
        src={src}
        loading="lazy"
        alt={item.title}
        className="h-full w-auto object-contain transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
        <span className="text-[#D7E2EA] font-semibold uppercase tracking-wide text-base">
          {item.title}
        </span>
      </div>
    </button>
  );
};

const Row = ({
  items,
  onItemClick,
}: {
  items: PortfolioItem[];
  onItemClick: (item: PortfolioItem) => void;
}) => {
  const tripled = [...items, ...items, ...items];
  return (
    <div className="flex gap-3" style={{ willChange: "transform" }}>
      {tripled.map((item, i) => (
        <Tile key={`${item.id}-${i}`} item={item} onClick={() => onItemClick(item)} />
      ))}
    </div>
  );
};

const MarqueeSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<PortfolioItem | null>(null);
  const [selectedImage, setSelectedImage] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("portfolio_items")
        .select("*")
        .order("display_order", { ascending: true });
      if (data) setItems(videosFirst(data as PortfolioItem[]));
    })();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const top = sectionRef.current.getBoundingClientRect().top + window.scrollY;
      setOffset((window.scrollY - top + window.innerHeight) * 0.3);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (item: PortfolioItem) => {
    if (item.type === "video" && item.video_url) setSelectedVideo(item);
    else if (item.project_url) window.open(item.project_url, "_blank");
    else if (item.image_url) setSelectedImage(item);
  };

  if (items.length === 0) return null;

  const half = Math.ceil(items.length / 2);
  const row1 = items.slice(0, half);
  const row2 = items.slice(half).length > 0 ? items.slice(half) : items.slice(0, half);

  return (
    <section
      ref={sectionRef}
      className="pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
      style={{ background: "#0C0C0C" }}
    >
      <div className="flex flex-col gap-3">
        <div style={{ transform: `translateX(${offset - 200}px)`, willChange: "transform" }}>
          <Row items={row1} onItemClick={handleClick} />
        </div>
        <div style={{ transform: `translateX(${-(offset - 200)}px)`, willChange: "transform" }}>
          <Row items={row2} onItemClick={handleClick} />
        </div>
      </div>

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

export default MarqueeSection;
