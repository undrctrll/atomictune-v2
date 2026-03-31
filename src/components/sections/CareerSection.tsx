import { motion } from "framer-motion";
import { careers } from "@/data";

const CareerSection = () => {
  return (
    <section id="career" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">Career in Film</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Paths to a <span className="gradient-text">Creative Career</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Explore the diverse career paths in the world of filmmaking and animation.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {careers.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group relative p-6 rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/40 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-primary/5 -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />
              <div className="relative">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 text-primary-foreground"
                  style={{ background: "var(--gradient-blue)" }}
                >
                  <c.icon size={20} />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2 text-foreground">{c.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareerSection;
