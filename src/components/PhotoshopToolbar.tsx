import { motion } from "framer-motion";
import {
  MousePointer2,
  Move,
  Square,
  Circle,
  Pencil,
  Eraser,
  PaintBucket,
  Type,
  Pen,
  Pipette,
  Hand,
  ZoomIn,
  Crop,
  Slice,
  Scissors,
  Stamp,
  History,
  Brush,
} from "lucide-react";

const tools = [
  { icon: MousePointer2, name: "Move Tool" },
  { icon: Move, name: "Transform" },
  { icon: Square, name: "Rectangle" },
  { icon: Circle, name: "Ellipse" },
  { icon: Pen, name: "Pen Tool" },
  { icon: Type, name: "Text" },
  { icon: Pencil, name: "Pencil" },
  { icon: Brush, name: "Brush" },
  { icon: Eraser, name: "Eraser" },
  { icon: PaintBucket, name: "Fill" },
  { icon: Pipette, name: "Eyedropper" },
  { icon: Crop, name: "Crop" },
  { icon: Slice, name: "Slice" },
  { icon: Scissors, name: "Cut" },
  { icon: Stamp, name: "Clone Stamp" },
  { icon: History, name: "History Brush" },
  { icon: Hand, name: "Hand Tool" },
  { icon: ZoomIn, name: "Zoom" },
];

const PhotoshopToolbar = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="glass-strong rounded-2xl p-2 flex flex-col gap-1 w-fit"
    >
      {/* Toolbar header */}
      <div className="flex items-center gap-1 px-2 py-1 border-b border-white/10 mb-2">
        <div className="w-2 h-2 rounded-full bg-red-500/80" />
        <div className="w-2 h-2 rounded-full bg-yellow-500/80" />
        <div className="w-2 h-2 rounded-full bg-green-500/80" />
      </div>

      {/* Tool icons grid */}
      <div className="grid grid-cols-2 gap-1">
        {tools.map((tool, index) => (
          <motion.button
            key={tool.name}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.7 + index * 0.05 }}
            whileHover={{ 
              scale: 1.15, 
              backgroundColor: "rgba(56, 189, 248, 0.2)",
            }}
            className="w-9 h-9 flex items-center justify-center rounded-lg text-muted-foreground hover:text-primary transition-all duration-200 relative group"
            title={tool.name}
          >
            <tool.icon size={16} strokeWidth={1.5} />
            
            {/* Tooltip */}
            <span className="absolute left-full ml-3 px-2 py-1 bg-card/90 backdrop-blur-sm text-xs text-foreground rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50 border border-white/10">
              {tool.name}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Color swatches */}
      <div className="mt-3 pt-3 border-t border-white/10 flex flex-col items-center gap-2">
        <div className="relative">
          <div className="w-7 h-7 rounded-md bg-foreground border-2 border-white/20 absolute -top-1 -left-1" />
          <div className="w-7 h-7 rounded-md bg-background border-2 border-white/20 relative top-2 left-2" />
        </div>
        <div className="flex gap-1 mt-3">
          <div className="w-4 h-4 rounded bg-gradient-to-br from-neon-cyan to-neon-purple" />
          <div className="w-4 h-4 rounded bg-gradient-to-br from-neon-purple to-neon-pink" />
        </div>
      </div>
    </motion.div>
  );
};

export default PhotoshopToolbar;
