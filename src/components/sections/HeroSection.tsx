import { motion } from "framer-motion";
import { Play, ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" fetchPriority="high" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 bg-background/50" />
      </div>

      <div className="relative container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-label mb-4">Film Production Studio</p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-extrabold leading-tight mb-6">
            Crafting Stories That
            <br />
            <span className="gradient-text">Move The World</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-base md:text-lg mb-8">
            AtomicTune is a creative film studio dedicated to producing visually stunning and emotionally powerful cinematic experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-sm font-bold text-primary-foreground transition-all hover:scale-105"
              style={{ background: "var(--gradient-blue)" }}
              onClick={() => document.querySelector("#films")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Play size={16} /> Explore Our Films
            </button>
            <button
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-sm font-bold border border-primary/30 text-foreground hover:bg-primary/10 transition-all"
              onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
            >
              Learn More
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 grid grid-cols-3 gap-6 max-w-lg mx-auto"
        >
          {[
            { num: "50+", label: "Films Produced" },
            { num: "120+", label: "Awards Won" },
            { num: "10M+", label: "Viewers" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl md:text-4xl font-display font-extrabold gradient-text">{s.num}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary/60"
      >
        <ChevronDown size={28} />
      </motion.div>
    </section>
  );
};

export default HeroSection;
