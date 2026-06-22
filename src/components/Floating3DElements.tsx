import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const Floating3DElements = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  // Parallax transforms at different speeds
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -500]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const scale1 = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.2, 0.8]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      style={{ perspective: "1000px" }}
    >
      {/* 3D Rotating Cube */}
      <motion.div
        style={{ y: y1, rotateX: rotate1, rotateY: rotate2 }}
        className="absolute top-[20%] right-[10%] w-20 h-20"
      >
        <div 
          className="w-full h-full relative"
          style={{ 
            transformStyle: "preserve-3d",
            transform: "rotateX(45deg) rotateY(45deg)"
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/30 to-neon-pink/20 border border-neon-purple/40 backdrop-blur-sm" 
               style={{ transform: "translateZ(40px)" }} />
          <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/30 to-neon-blue/20 border border-neon-cyan/40 backdrop-blur-sm" 
               style={{ transform: "rotateY(180deg) translateZ(40px)" }} />
          <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/30 to-neon-purple/20 border border-neon-pink/40 backdrop-blur-sm" 
               style={{ transform: "rotateY(-90deg) translateZ(40px)" }} />
          <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/30 to-neon-cyan/20 border border-neon-blue/40 backdrop-blur-sm" 
               style={{ transform: "rotateY(90deg) translateZ(40px)" }} />
        </div>
      </motion.div>

      {/* 3D Floating Pyramid */}
      <motion.div
        style={{ y: y2, rotate: rotate2, scale: scale1 }}
        className="absolute top-[60%] left-[5%]"
      >
        <div 
          className="w-0 h-0 border-l-[30px] border-r-[30px] border-b-[50px] border-l-transparent border-r-transparent border-b-neon-cyan/40"
          style={{ 
            filter: "drop-shadow(0 0 20px rgba(34, 211, 238, 0.3))",
          }}
        />
      </motion.div>

      {/* 3D Torus/Ring */}
      <motion.div
        style={{ y: y3, rotateX: rotate1 }}
        className="absolute top-[40%] right-[20%] w-24 h-24"
      >
        <div 
          className="w-full h-full rounded-full border-4 border-neon-purple/40"
          style={{ 
            boxShadow: "0 0 30px rgba(168, 85, 247, 0.3), inset 0 0 30px rgba(168, 85, 247, 0.1)",
            transform: "rotateX(70deg)"
          }}
        />
      </motion.div>

      {/* 3D Floating Sphere */}
      <motion.div
        style={{ y: y1, scale: scale1 }}
        animate={{
          x: [0, 20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[80%] right-[30%] w-16 h-16"
      >
        <div 
          className="w-full h-full rounded-full bg-gradient-to-br from-neon-pink/40 to-neon-purple/20"
          style={{ 
            boxShadow: "0 0 40px rgba(236, 72, 153, 0.4), inset -5px -5px 20px rgba(0,0,0,0.3), inset 5px 5px 20px rgba(255,255,255,0.1)",
          }}
        />
      </motion.div>

      {/* 3D Diamond */}
      <motion.div
        style={{ y: y2, rotate: rotate1 }}
        className="absolute top-[30%] left-[15%]"
      >
        <div className="relative w-12 h-12" style={{ transformStyle: "preserve-3d" }}>
          <div 
            className="absolute inset-0 bg-gradient-to-br from-neon-cyan/50 to-transparent"
            style={{ 
              clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
              boxShadow: "0 0 30px rgba(34, 211, 238, 0.5)",
            }}
          />
        </div>
      </motion.div>

      {/* Floating Hexagon */}
      <motion.div
        style={{ y: y3, rotate: rotate2 }}
        className="absolute top-[70%] left-[25%]"
      >
        <div 
          className="w-14 h-16"
          style={{ 
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            background: "linear-gradient(135deg, rgba(168, 85, 247, 0.4), rgba(59, 130, 246, 0.2))",
            boxShadow: "0 0 25px rgba(168, 85, 247, 0.3)",
          }}
        />
      </motion.div>

      {/* 3D Floating Dots Grid */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-[50%] right-[5%] grid grid-cols-3 gap-3"
      >
        {[...Array(9)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              z: [0, 20, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
            className="w-2 h-2 rounded-full bg-neon-cyan/60"
            style={{ boxShadow: "0 0 10px rgba(34, 211, 238, 0.5)" }}
          />
        ))}
      </motion.div>

      {/* Glowing Line */}
      <motion.div
        style={{ scaleY: useTransform(scrollYProgress, [0, 1], [0.5, 1.5]) }}
        className="absolute left-[50%] top-0 w-px h-screen bg-gradient-to-b from-transparent via-neon-purple/30 to-transparent"
      />
    </div>
  );
};

export default Floating3DElements;
