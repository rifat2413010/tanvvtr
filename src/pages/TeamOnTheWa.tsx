import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const TeamOnTheWa = () => {
  const youtubeEmbedUrl = "https://www.youtube.com/embed/ZCJXAfhHzVg";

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
        <div className="container mx-auto max-w-3xl">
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
              Team On The Way
            </h1>
            <p className="text-xl text-muted-foreground">
              Video Demo
            </p>
          </motion.div>

          {/* YouTube Video Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12 flex justify-center"
          >
            <div className="w-full max-w-[400px] rounded-2xl overflow-hidden shadow-2xl shadow-primary/10" style={{ aspectRatio: "9/16" }}>
              <iframe
                src={youtubeEmbedUrl}
                title="Team On The Way - Video Demo"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </motion.div>

          {/* Project Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass rounded-2xl p-8 text-center"
          >
            <h3 className="text-xl font-semibold mb-2">Project Details</h3>
            <p className="text-muted-foreground">
              Video production and editing demo for Team On The Way.
            </p>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default TeamOnTheWa;
