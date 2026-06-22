import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ExternalLink, Play } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import VideoPlayer from "./VideoPlayer";
import TiltCard from "./TiltCard";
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
  is_featured: boolean;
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

// Gradient colors for cards
const gradientColors = [
  "from-neon-cyan to-neon-blue",
  "from-neon-purple to-neon-pink",
  "from-neon-pink to-neon-purple",
  "from-neon-blue to-neon-cyan",
  "from-neon-cyan to-neon-purple",
  "from-neon-purple to-neon-cyan",
];

const PortfolioSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<PortfolioItem | null>(null);
  const [selectedImage, setSelectedImage] = useState<PortfolioItem | null>(null);
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([]);
  const [categories, setCategories] = useState<PortfolioCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [portfolioRes, categoriesRes] = await Promise.all([
      supabase.from('portfolio_items').select('*').order('display_order', { ascending: true }),
      supabase.from('portfolio_categories').select('*').order('display_order', { ascending: true })
    ]);

    if (portfolioRes.error) {
      console.error('Error fetching portfolio items:', portfolioRes.error);
    } else if (portfolioRes.data) {
      setPortfolioItems(videosFirst(portfolioRes.data as PortfolioItem[]));
    }

    if (categoriesRes.data) {
      setCategories(categoriesRes.data as PortfolioCategory[]);
    }

    setLoading(false);
  };

  const handleItemClick = (item: PortfolioItem) => {
    console.log('Item clicked:', item.title, 'type:', item.type, 'image_url:', item.image_url);
    if (item.type === "video" && item.video_url) {
      setSelectedVideo(item);
    } else if (item.image_url) {
      // Open image in lightbox modal
      console.log('Opening image lightbox for:', item.title);
      setSelectedImage(item);
    } else if (item.project_url) {
      window.open(item.project_url, '_blank');
    }
  };

  const getGradient = (index: number) => gradientColors[index % gradientColors.length];

  const filteredItems = selectedCategory === "All" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  if (loading) {
    return (
      <section id="portfolio" className="section-spacing relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
          </div>
        </div>
      </section>
    );
  }

  console.log('PortfolioSection render:', { 
    loading, 
    portfolioItemsCount: portfolioItems.length, 
    filteredItemsCount: filteredItems.length,
    selectedCategory,
    isInView 
  });

  return (
    <>
      <section id="portfolio" className="section-spacing relative overflow-hidden min-h-screen">
        {/* Background decoration */}
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-gradient-to-b from-neon-purple/10 to-transparent rounded-full blur-3xl -translate-x-1/2" />

        <div className="container mx-auto px-6" ref={ref}>
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 md:mb-20"
          >
            <p className="text-primary font-medium mb-3 tracking-wider uppercase text-sm">
              My Recent Work
            </p>
            <h2 className="text-4xl md:text-5xl font-bold font-sora text-gradient mb-4">
              Portfolio
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A showcase of my creative projects and digital solutions
            </p>
          </motion.div>

          {/* Category Filter Buttons */}
          {categories.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap justify-center gap-3 mb-12"
            >
              <button
                onClick={() => setSelectedCategory("All")}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === "All"
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                    : "glass border border-white/10 text-muted-foreground hover:text-foreground hover:border-primary/50"
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === cat.name
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                      : "glass border border-white/10 text-muted-foreground hover:text-foreground hover:border-primary/50"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </motion.div>
          )}

          {/* Portfolio Grid */}
          {filteredItems.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {portfolioItems.length === 0 
                  ? "No portfolio items yet. Check back soon!" 
                  : "No items in this category."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" style={{ perspective: "1000px" }}>
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <TiltCard
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => handleItemClick(item)}
                    className={`group overflow-hidden rounded-3xl cursor-pointer ${
                      index === 0 || index === 3 ? "md:row-span-1" : ""
                    }`}
                  >
                  {/* Image or gradient background - 16:9 for videos, 4:3 for images */}
                  <div className={`relative bg-muted/20 ${item.type === 'video' ? 'aspect-video' : 'aspect-[4/3]'}`}>
                    {item.type === 'video' && item.thumbnail_url ? (
                      <img 
                        src={item.thumbnail_url} 
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          console.log('Thumbnail failed to load:', item.thumbnail_url);
                          const target = e.currentTarget;
                          target.style.display = 'none';
                          // Show fallback gradient
                          const parent = target.parentElement;
                          if (parent) {
                            const fallback = document.createElement('div');
                            fallback.className = `w-full h-full bg-gradient-to-br ${gradientColors[index % gradientColors.length]} opacity-80 flex items-center justify-center`;
                            fallback.innerHTML = `<span class="text-white/60 text-lg font-medium">${item.title}</span>`;
                            parent.appendChild(fallback);
                          }
                        }}
                      />
                    ) : item.image_url ? (
                      <img 
                        src={item.image_url} 
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          console.log('Image failed to load:', item.image_url);
                          const target = e.currentTarget;
                          target.style.display = 'none';
                          // Show fallback gradient
                          const parent = target.parentElement;
                          if (parent) {
                            const fallback = document.createElement('div');
                            fallback.className = `w-full h-full bg-gradient-to-br ${gradientColors[index % gradientColors.length]} opacity-80 flex items-center justify-center`;
                            fallback.innerHTML = `<span class="text-white/60 text-lg font-medium">${item.title}</span>`;
                            parent.appendChild(fallback);
                          }
                        }}
                      />
                    ) : (
                      <div className={`w-full h-full bg-gradient-to-br ${getGradient(index)} opacity-80 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center`}>
                        <span className="text-white/60 text-lg font-medium">{item.title}</span>
                      </div>
                    )}
                  </div>

                  {/* Type indicator */}
                  {item.type === "video" && (
                    <div className="absolute top-4 right-4 z-10">
                      <div className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center">
                        <Play className="w-4 h-4 text-primary ml-0.5" fill="currentColor" />
                      </div>
                    </div>
                  )}
                  {item.type === "website" && (
                    <div className="absolute top-4 right-4 z-10">
                      <div className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center">
                        <ExternalLink className="w-4 h-4 text-primary" />
                      </div>
                    </div>
                  )}

                  {/* Pattern overlay */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:20px_20px]" />
                  </div>

                  {/* Content overlay on hover */}
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: hoveredId === item.id ? 1 : 0,
                      y: hoveredId === item.id ? 0 : 20,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-background/80 backdrop-blur-md flex flex-col items-center justify-center p-6"
                  >
                    <motion.div
                      initial={{ scale: 0.8 }}
                      animate={{ scale: hoveredId === item.id ? 1 : 0.8 }}
                      transition={{ duration: 0.3 }}
                                      className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4"
                                    >
                                      {item.type === "video" ? (
                                        <Play className="w-6 h-6 text-primary-foreground ml-0.5" fill="currentColor" />
                                      ) : (
                                        <ExternalLink className="w-6 h-6 text-primary-foreground" />
                                      )}
                                    </motion.div>
                                    <h4 className="text-xl font-semibold text-center mb-2">
                                      {item.title}
                                    </h4>
                                    <span className="px-4 py-1 rounded-full text-sm bg-white/10 text-muted-foreground">
                                      {item.category || 'Project'}
                                    </span>
                                    {item.type === "video" && item.video_url && (
                                      <span className="mt-2 text-xs text-primary">Click to play</span>
                                    )}
                                    {item.type === "website" && item.project_url && (
                                      <span className="mt-2 text-xs text-primary">Click to visit</span>
                                    )}
                    {item.description && (
                      <p className="mt-3 text-sm text-muted-foreground text-center line-clamp-2">
                        {item.description}
                      </p>
                    )}
                  </motion.div>

                  {/* Default title at bottom */}
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: hoveredId === item.id ? 0 : 1,
                      y: hoveredId === item.id ? -20 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background/90 to-transparent"
                  >
                    <span className="text-xs text-primary mb-1 block">
                      {item.category || 'Project'}
                    </span>
                    <h4 className="text-lg font-semibold">{item.title}</h4>
                  </motion.div>

                  {/* Border glow on hover */}
                  <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-primary/50 transition-all duration-300" />
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          )}

          {/* View All Button */}
          {filteredItems.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-center mt-12"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-2xl glass border border-primary/30 text-foreground font-semibold hover:border-primary/60 hover:bg-primary/10 transition-all duration-300"
              >
                View All Projects
              </motion.button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Video Modal */}
      {selectedVideo && selectedVideo.video_url && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-lg"
          onClick={() => setSelectedVideo(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <VideoPlayer
              src={selectedVideo.video_url}
              poster={selectedVideo.thumbnail_url || undefined}
              title={selectedVideo.title}
              className="w-full max-h-[80vh] rounded-2xl shadow-2xl shadow-primary/20"
            />
            <button
              onClick={() => setSelectedVideo(null)}
              className="mt-4 mx-auto block px-6 py-2 rounded-full bg-muted text-muted-foreground hover:bg-muted/80 transition-colors"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* Image Lightbox Modal */}
      {selectedImage && selectedImage.image_url && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-lg"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-5xl flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.image_url}
              alt={selectedImage.title}
              className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl shadow-primary/20"
            />
            <div className="mt-4 text-center">
              <h3 className="text-xl font-semibold text-foreground">{selectedImage.title}</h3>
              {selectedImage.description && (
                <p className="mt-2 text-muted-foreground max-w-2xl">{selectedImage.description}</p>
              )}
              {selectedImage.project_url && (
                <a
                  href={selectedImage.project_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block px-6 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  Visit Project
                </a>
              )}
            </div>
            <button
              onClick={() => setSelectedImage(null)}
              className="mt-4 px-6 py-2 rounded-full bg-muted text-muted-foreground hover:bg-muted/80 transition-colors"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default PortfolioSection;
