import { motion } from "framer-motion";
import { services } from "@/data";

const AboutSection = () => {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">Our Services</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            What We <span className="gradient-text">Do Best</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-6 rounded-2xl border border-border bg-card hover:border-primary/40 transition-all duration-300"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-primary-foreground"
                style={{ background: "var(--gradient-blue)" }}
              >
                <s.icon size={22} />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2 text-foreground">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Accomplishments */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 p-8 md:p-12 rounded-2xl text-center"
          style={{ background: "var(--gradient-card)" }}
        >
          <p className="section-label mb-3">Our Accomplishments</p>
          <h2 className="text-2xl md:text-4xl font-display font-bold mb-8 max-w-2xl mx-auto">
            We have expanded our creative vision, establishing a{" "}
            <span className="gradient-text">global presence</span>
          </h2>
          <div className="grid grid-cols-3 gap-8 max-w-md mx-auto">
            {[
              { num: "126+", label: "Clients" },
              { num: "300+", label: "Projects" },
              { num: "25+", label: "Awards" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl md:text-4xl font-display font-extrabold gradient-text">{s.num}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
