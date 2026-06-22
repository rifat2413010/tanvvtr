import { motion } from "framer-motion";

const FloatingShapes = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large gradient orb - top right */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          x: [0, 20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-gradient-to-br from-neon-purple/20 to-neon-pink/10 blur-3xl"
      />

      {/* Medium orb - left */}
      <motion.div
        animate={{
          y: [0, 40, 0],
          x: [0, -20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute top-1/3 -left-24 w-72 h-72 rounded-full bg-gradient-to-br from-neon-cyan/15 to-neon-blue/10 blur-3xl"
      />

      {/* Small floating circles */}
      <motion.div
        animate={{
          y: [0, -50, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/4 right-1/4 w-4 h-4 rounded-full bg-neon-cyan/40"
      />

      <motion.div
        animate={{
          y: [0, 30, 0],
          x: [0, 30, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-1/3 right-1/3 w-3 h-3 rounded-full bg-neon-purple/50"
      />

      <motion.div
        animate={{
          y: [0, -20, 0],
          x: [0, -15, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
        className="absolute top-2/3 left-1/4 w-2 h-2 rounded-full bg-neon-pink/40"
      />

      {/* Gradient lines */}
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-0 left-1/2 w-px h-96 bg-gradient-to-b from-transparent via-neon-cyan/20 to-transparent"
      />

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
};

export default FloatingShapes;
