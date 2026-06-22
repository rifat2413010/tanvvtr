import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Palette,
  Video,
  Globe,
  Bot,
  Share2,
  Award,
} from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Graphics Design",
    description:
      "Creating stunning visuals, marketing materials, and eye-catching designs that make your brand stand out.",
  },
  {
    icon: Video,
    title: "Video Editing",
    description:
      "Professional video editing with modern transitions, color grading, and motion graphics for impactful content.",
  },
  {
    icon: Globe,
    title: "Web Design",
    description:
      "Custom websites with beautiful designs, seamless functionality, and optimized performance.",
  },
  {
    icon: Bot,
    title: "AI Chatbot / Agent Making",
    description:
      "Building intelligent AI agents and chatbots that automate tasks and enhance customer experience.",
  },
  {
    icon: Share2,
    title: "Social Media Management",
    description:
      "Strategic social media management with engaging content creation and community building.",
  },
  {
    icon: Award,
    title: "Branding & Identity Design",
    description:
      "Complete brand identity packages including logos, color schemes, and brand guidelines.",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-spacing relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-gradient-to-bl from-neon-pink/10 to-transparent rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-6" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-primary font-medium mb-3 tracking-wider uppercase text-sm">
            What I Offer
          </p>
          <h2 className="text-4xl md:text-5xl font-bold font-sora text-gradient mb-4">
            My Services
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive digital solutions to elevate your brand and business
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              {/* Card */}
              <div className="glass rounded-3xl p-8 h-full transition-all duration-500 hover:neon-glow-purple border border-white/5 hover:border-primary/30">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6 group-hover:from-primary/30 group-hover:to-secondary/30 transition-all duration-300"
                >
                  <service.icon className="w-8 h-8 text-primary group-hover:text-foreground transition-colors duration-300" />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-semibold font-sora mb-3 group-hover:text-gradient transition-all duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                {/* Hover indicator */}
                <div className="mt-6 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-sm font-medium">Learn More</span>
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </div>
              </div>

              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
