import { motion } from "framer-motion";
import { ArrowLeft, Play } from "lucide-react";
import { Link } from "react-router-dom";
import VideoPlayer from "@/components/VideoPlayer";
import rjThumbnail from "@/assets/rj-thumbnail.jpg";

const RJProject = () => {
  const videoUrl = "https://gswbqwxgozcuxbnigkee.supabase.co/storage/v1/object/public/portfolio-media/videos/1770198389431-34fk5e.mp4";
  const videoThumbnail = rjThumbnail;
  const originalThumbnail = "https://gswbqwxgozcuxbnigkee.supabase.co/storage/v1/object/public/portfolio-media/images/1770213214245-ioy4j.jpg";

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-strong">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft size={20} />
            <span className="font-medium">Back to Portfolio</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <div className="pt-24 pb-16 px-6">
        <div className="container mx-auto max-w-5xl">
          {/* Title Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Video Production
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-sora mb-4">
              Recreate Video & Thumbnail
            </h1>
            <p className="text-xl text-muted-foreground">
              for <span className="text-primary font-semibold">Studio of Creative Arts Ltd</span>
            </p>
          </motion.div>

          {/* Video Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <VideoPlayer
              src={videoUrl}
              poster={videoThumbnail}
              title="Studio of Creative Arts Ltd - Recreate Video"
              className="rounded-2xl shadow-2xl shadow-primary/10"
            />
          </motion.div>

          {/* Thumbnail Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold font-sora text-center">Thumbnail Design</h2>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/10">
              <img
                src={originalThumbnail}
                alt="Thumbnail for Studio of Creative Arts Ltd"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* Project Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 glass rounded-2xl p-8 text-center"
          >
            <h3 className="text-xl font-semibold mb-2">Project Details</h3>
            <p className="text-muted-foreground">
              Video recreation and custom thumbnail design for Studio of Creative Arts Ltd.
            </p>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default RJProject;
