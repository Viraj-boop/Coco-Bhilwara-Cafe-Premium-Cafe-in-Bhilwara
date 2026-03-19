import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Coffee, Wifi, Music, Clock, Users, Star } from "lucide-react";

const highlights = [
  { icon: Coffee, title: "Premium Beans", desc: "Sourced from the finest estates" },
  { icon: Wifi, title: "High-Speed WiFi", desc: "Work-friendly environment" },
  { icon: Music, title: "Curated Playlist", desc: "Lo-fi to jazz, always on point" },
  { icon: Clock, title: "Open Late", desc: "9 AM – 11 PM, every day" },
  { icon: Users, title: "Private Events", desc: "Birthday & corporate hosting" },
  { icon: Star, title: "Top Rated", desc: "4.5★ on Google & Justdial" },
];

const HighlightsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-[0.25em] text-primary font-medium">Why Coco</span>
          <div className="divider-gold mt-4 mb-6 mx-auto" />
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            The Coco <span className="text-gradient-gold">Difference</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 md:p-8 text-center hover-glow group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-base md:text-lg font-bold text-foreground mb-1">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HighlightsSection;
