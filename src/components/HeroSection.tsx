import { motion } from "framer-motion";
import tanvirPhoto from "@/assets/tanvir-photo.png";
import PhotoshopToolbar from "./PhotoshopToolbar";
import FloatingShapes from "./FloatingShapes";
import TypewriterText from "./TypewriterText";

const HeroSection = () => {
  const roles = ["Designer", "Editor", "Developer", "AI Builder"];

  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center overflow-hidden pt-20"
    >
      <FloatingShapes />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
          {/* Photoshop Toolbar - Hidden on mobile, visible on desktop left side */}
          <div className="hidden lg:block lg:order-1">
            <PhotoshopToolbar />
          </div>

          {/* Photo Section with Toolbar on mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative lg:order-2 order-2 flex flex-row items-center gap-4"
          >
            {/* Toolbar on left side of photo for mobile */}
            <div className="lg:hidden">
              <PhotoshopToolbar />
            </div>
            
            <div className="relative">
              {/* Glow effect behind photo */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/30 via-neon-purple/20 to-neon-pink/30 rounded-4xl blur-3xl scale-110" />
              
              {/* Photo frame */}
              <div className="relative border-gradient rounded-4xl p-2 neon-glow-purple">
                <div className="relative overflow-hidden rounded-3xl">
                  <img
                    src={tanvirPhoto}
                    alt="Tanvir Rifat - Creative Designer"
                    className="w-48 md:w-80 lg:w-96 h-auto object-cover"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                </div>
              </div>

              {/* Experience badge */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute -right-4 md:-right-8 bottom-16 glass rounded-2xl px-4 py-3 neon-glow-cyan"
              >
                <p className="text-3xl font-bold text-gradient">3+</p>
                <p className="text-xs text-muted-foreground">Years Exp.</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-center lg:text-left lg:order-3 order-3 max-w-lg"
          >
            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-primary font-medium mb-4 tracking-wider uppercase text-sm"
            >
              Welcome to my portfolio
            </motion.p>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold font-sora mb-4 leading-tight"
            >
              Hi, I'm{" "}
              <span className="text-gradient">Tanvir Rifat</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-xl md:text-2xl text-muted-foreground mb-4 font-inter"
            >
              Creative Designer & Full-Stack Digital Creator
            </motion.p>

            {/* Typing effect */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="text-lg mb-6"
            >
              <TypewriterText texts={roles} />
            </motion.div>

            {/* Experience text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="text-muted-foreground mb-8"
            >
              3+ Years of Creative Experience
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="#portfolio"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold text-center hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
              >
                View My Work
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-2xl glass border border-primary/30 text-foreground font-semibold text-center hover:border-primary/60 hover:bg-primary/10 transition-all duration-300"
              >
                Let's Talk
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-primary"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
