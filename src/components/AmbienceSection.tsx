import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import ambience1 from "@/assets/ambience-1.jpg";
import ambience2 from "@/assets/ambience-2.jpg";
import ambience3 from "@/assets/ambience-3.jpg";

const images = [
  { src: ambience1, alt: "Cozy lounge seating", span: "md:col-span-2 md:row-span-2" },
  { src: ambience2, alt: "Premium bar counter", span: "" },
  { src: ambience3, alt: "Outdoor terrace", span: "" },
];

const AmbienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="ambience" className="section-padding bg-noise relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-[0.25em] text-primary font-medium">The Space</span>
          <div className="divider-gold mt-4 mb-6 mx-auto" />
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Feel the <span className="text-gradient-gold">Ambience</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mt-4">
            Every corner of Coco Bhilwara is designed to make you stay a little longer.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {images.map((img, i) => (
            <motion.div
              key={img.alt}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`relative rounded-2xl overflow-hidden group ${img.span} min-h-[240px] md:min-h-[280px]`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 absolute inset-0"
              />
              <div className="absolute inset-0 bg-background/20 group-hover:bg-background/10 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AmbienceSection;
