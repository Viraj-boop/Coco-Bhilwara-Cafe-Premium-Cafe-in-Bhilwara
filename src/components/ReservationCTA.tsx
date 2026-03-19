import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ReservationCTA = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="reserve" className="section-padding relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="glass-card rounded-3xl p-10 md:p-16 text-center glow-gold relative overflow-hidden"
        >
          {/* Decorative glow */}
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-primary/5 rounded-full blur-3xl" />

          <span className="text-sm uppercase tracking-[0.25em] text-primary font-medium relative z-10">
            Reserve Your Spot
          </span>
          <div className="divider-gold mt-4 mb-6 mx-auto relative z-10" />
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4 relative z-10">
            Your Table <span className="text-gradient-gold">Awaits</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-10 text-base md:text-lg relative z-10">
            Whether it's a casual meetup, a date night, or a creative work session — make it memorable at Coco Bhilwara.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <a
              href="tel:+919800000000"
              className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-base hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 hover:scale-105"
            >
              Call to Reserve
            </a>
            <a
              href="https://wa.me/919800000000?text=Hi%2C%20I%27d%20like%20to%20reserve%20a%20table%20at%20Coco%20Bhilwara%20Cafe"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full border border-primary/40 text-foreground font-semibold text-base hover:bg-primary/10 transition-all duration-300"
            >
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ReservationCTA;
