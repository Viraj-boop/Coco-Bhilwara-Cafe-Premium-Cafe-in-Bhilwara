import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";

const LocationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="location" className="section-padding bg-noise relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-[0.25em] text-primary font-medium">Find Us</span>
          <div className="divider-gold mt-4 mb-6 mx-auto" />
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Visit <span className="text-gradient-gold">Coco Bhilwara</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl overflow-hidden glow-gold h-[350px] md:h-full min-h-[350px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.5!2d74.63!3d25.35!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDIxJzAwLjAiTiA3NMKwMzcnNDguMCJF!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Coco Bhilwara Cafe Location"
              className="grayscale-[0.3] contrast-[1.1]"
            />
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col justify-center gap-6"
          >
            {[
              {
                icon: MapPin,
                title: "Address",
                content: "Near PC Education, Sindhu Nagar, Bhilwara, Rajasthan",
              },
              {
                icon: Clock,
                title: "Hours",
                content: "Monday – Sunday: 9:00 AM – 11:00 PM",
              },
              {
                icon: Phone,
                title: "Contact",
                content: "+91 98XXX XXXXX",
              },
            ].map((item, i) => (
              <div key={item.title} className="glass-card rounded-2xl p-6 flex items-start gap-4 hover-glow">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground text-sm mt-1">{item.content}</p>
                </div>
              </div>
            ))}

            <a
              href="https://www.google.com/maps/search/Coco+Bhilwara+Cafe+Sindhu+Nagar+Bhilwara"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
            >
              <Navigation className="w-4 h-4" />
              Get Directions
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
