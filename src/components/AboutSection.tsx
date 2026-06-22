import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import tanvirPhoto from "@/assets/tanvir-photo.png";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-spacing relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-neon-purple/10 to-transparent rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-primary font-medium mb-3 tracking-wider uppercase text-sm">
            Get to Know Me
          </p>
          <h2 className="text-4xl md:text-5xl font-bold font-sora text-gradient">
            About Me
          </h2>
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-2 lg:order-1"
          >
            <h3 className="text-2xl md:text-3xl font-semibold mb-6 font-sora">
              A Passionate{" "}
              <span className="text-gradient">Digital Creator</span>
            </h3>

            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              I am a multi-skilled digital creator specializing in graphics
              design, video editing, web design, AI agent creation,
              and modern UI/UX experiences.
            </p>

            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Over the last 3+ years, I've worked on hundreds of creative
              projects, helping brands stand out visually and digitally. I love
              solving problems, designing meaningful visuals, and building
              powerful digital systems.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              {[
                { value: "3+", label: "Years Experience" },
                { value: "100+", label: "Projects Done" },
                { value: "50+", label: "Happy Clients" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="text-center glass rounded-2xl p-4"
                >
                  <p className="text-3xl md:text-4xl font-bold text-gradient mb-1">
                    {stat.value}
                  </p>
                  <p className="text-xs md:text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

          </motion.div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-primary/30 rounded-3xl" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-secondary/30 rounded-3xl" />

              {/* Main photo container */}
              <div className="relative">
                {/* Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/20 via-neon-purple/20 to-neon-pink/20 rounded-4xl blur-2xl scale-105" />

                {/* Photo frame */}
                <div className="relative border-gradient rounded-4xl p-1 animate-glow-pulse">
                  <div className="overflow-hidden rounded-3xl bg-card">
                    <img
                      src={tanvirPhoto}
                      alt="Tanvir Rifat"
                      className="w-72 md:w-80 lg:w-96 h-auto object-cover"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent rounded-3xl" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
