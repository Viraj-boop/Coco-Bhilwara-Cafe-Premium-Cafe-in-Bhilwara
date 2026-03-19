import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import signatureCoffee from "@/assets/signature-coffee.jpg";
import dessert from "@/assets/dessert.jpg";
import foodItem from "@/assets/food-item.jpg";

const menuItems = [
  {
    title: "Signature Brews",
    description: "From single-origin pour-overs to our legendary Coco Mocha — each cup is a masterpiece.",
    image: signatureCoffee,
    items: ["Coco Mocha", "Hazelnut Latte", "Cold Brew Reserve", "Matcha Oat Fusion"],
    price: "From ₹149",
  },
  {
    title: "Artisan Desserts",
    description: "Handcrafted pastries and desserts that pair perfectly with your favorite brew.",
    image: dessert,
    items: ["Belgian Waffle Stack", "Tiramisu Jar", "Nutella Croissant", "Berry Cheesecake"],
    price: "From ₹179",
  },
  {
    title: "Gourmet Bites",
    description: "Hearty, wholesome meals crafted with fresh, locally-sourced ingredients.",
    image: foodItem,
    items: ["Smash Burger", "Paneer Tikka Wrap", "Loaded Nachos", "Pesto Pasta Bowl"],
    price: "From ₹199",
  },
];

const MenuSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="menu" className="section-padding relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-[0.25em] text-primary font-medium">The Menu</span>
          <div className="divider-gold mt-4 mb-6 mx-auto" />
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Signature <span className="text-gradient-gold">Offerings</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {menuItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass-card rounded-2xl overflow-hidden hover-glow group"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <span className="absolute bottom-4 right-4 text-sm font-semibold text-primary bg-background/80 px-3 py-1 rounded-full backdrop-blur-sm">
                  {item.price}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{item.description}</p>
                <ul className="space-y-1.5">
                  {item.items.map((menuItem) => (
                    <li key={menuItem} className="text-sm text-foreground/70 flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary" />
                      {menuItem}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
