import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import {
  Palette,
  Video,
  Globe,
  Bot,
  Share2,
  Sparkles,
} from "lucide-react";

const skills = [
  { name: "Graphics Design", percentage: 90, icon: Palette },
  { name: "Video Editing", percentage: 95, icon: Video },
  { name: "Website Design", percentage: 69, icon: Globe },
  { name: "AI Agent Creating", percentage: 76, icon: Bot },
  { name: "Social Media Design", percentage: 96, icon: Share2 },
  { name: "Branding & Logo", percentage: 93, icon: Sparkles },
];

const SkillBar = ({
  skill,
  index,
  isInView,
}: {
  skill: (typeof skills)[0];
  index: number;
  isInView: boolean;
}) => {
  const [animatedPercentage, setAnimatedPercentage] = useState(0);

  useEffect(() => {
    if (isInView) {
      const timeout = setTimeout(() => {
        const duration = 1500;
        const steps = 60;
        const increment = skill.percentage / steps;
        let current = 0;

        const interval = setInterval(() => {
          current += increment;
          if (current >= skill.percentage) {
            setAnimatedPercentage(skill.percentage);
            clearInterval(interval);
          } else {
            setAnimatedPercentage(Math.floor(current));
          }
        }, duration / steps);

        return () => clearInterval(interval);
      }, index * 150);

      return () => clearTimeout(timeout);
    }
  }, [isInView, skill.percentage, index]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass rounded-2xl p-6 hover:neon-glow-cyan transition-all duration-500"
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
          <skill.icon className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-foreground">{skill.name}</h4>
        </div>
        <span className="text-2xl font-bold text-gradient">
          {animatedPercentage}%
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-3 bg-muted rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.percentage}%` } : {}}
          transition={{ duration: 1.5, delay: index * 0.15, ease: "easeOut" }}
          className="h-full rounded-full relative overflow-hidden"
          style={{
            background: `linear-gradient(90deg, hsl(var(--neon-cyan)), hsl(var(--neon-purple)), hsl(var(--neon-pink)))`,
          }}
        >
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
        </motion.div>
      </div>
    </motion.div>
  );
};

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-spacing relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-neon-cyan/10 to-transparent rounded-full blur-3xl" />

      <div className="container mx-auto px-6" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-primary font-medium mb-3 tracking-wider uppercase text-sm">
            My Expertise
          </p>
          <h2 className="text-4xl md:text-5xl font-bold font-sora text-gradient mb-4">
            Skills & Proficiency
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Years of experience have helped me master these creative and
            technical skills
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <SkillBar
              key={skill.name}
              skill={skill}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>

      {/* Add shimmer keyframe */}
      <style>{`
        @keyframes shimmer {
          100% {
            transform: translateX(200%);
          }
        }
      `}</style>
    </section>
  );
};

export default SkillsSection;
