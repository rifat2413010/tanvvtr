import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 border-t border-white/5">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-gradient-to-t from-primary/10 to-transparent blur-3xl" />

      <div className="container mx-auto px-6 relative">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold font-sora text-gradient"
          >
            Tanvir Rifat
          </motion.a>

          {/* Copyright */}
          <p className="text-muted-foreground text-sm flex items-center gap-1">
            © {currentYear} Made with{" "}
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 text-accent fill-accent" />
            </motion.span>{" "}
            by Tanvir Rifat
          </p>

          {/* Back to top */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.05, y: -3 }}
            className="px-6 py-2 rounded-full glass text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-300"
          >
            Back to Top ↑
          </motion.a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
