import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import ambience1 from "@/assets/ambience-1.jpg";

const StorySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="story" className="section-padding bg-noise relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div ref={ref} className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden glow-gold">
              <img
                src={ambience1}
                alt="Coco Bhilwara Cafe cozy interior"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>
            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-6 -right-4 md:right-8 glass-card rounded-2xl px-6 py-4 shadow-xl"
            >
              <p className="text-3xl font-display font-bold text-gradient-gold">5+</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Years of Craft</p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-sm uppercase tracking-[0.25em] text-primary font-medium">Our Story</span>
            <div className="divider-gold mt-4 mb-6" />
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Crafted with Passion,{" "}
              <span className="text-gradient-gold">Served with Soul</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-base md:text-lg">
              Born from a love for the perfect cup and a dream to bring world-class cafe culture to the heart of Bhilwara, Coco Bhilwara Cafe is more than a coffee shop — it's a destination.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 text-base md:text-lg">
              Every bean is sourced with care, every recipe perfected through countless iterations, and every visit designed to feel like coming home to something extraordinary. Near PC Education in Sindhu Nagar, we've created a space where conversations flow, creativity sparks, and flavors inspire.
            </p>
            <div className="flex gap-8">
              {[
                { value: "50+", label: "Menu Items" },
                { value: "10K+", label: "Happy Guests" },
                { value: "4.5★", label: "Avg. Rating" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-display font-bold text-gradient-gold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
