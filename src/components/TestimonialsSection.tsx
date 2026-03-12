import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "reviews.1.name", text: "reviews.1.text", stars: 4 },
  { name: "reviews.2.name", text: "reviews.2.text", stars: 4 },
  { name: "reviews.3.name", text: "reviews.3.text", stars: 5 },
];

const TestimonialsSection = () => {
  const { t } = useLanguage();

  return (
    <section id="reviews" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3">— {t("nav.reviews")} —</p>
          <h2 className="text-3xl md:text-5xl font-bold">{t("reviews.title")}</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reviews.map(({ name, text, stars }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-card border border-border rounded-3xl p-7 relative hover:border-primary/30 hover:-translate-y-1 transition-all group"
            >
              <Quote className="w-10 h-10 text-primary/10 absolute top-5 right-5 group-hover:text-primary/20 transition-colors" />
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, si) => (
                  <Star
                    key={si}
                    className={`w-4 h-4 ${si < stars ? "fill-primary text-primary" : "text-primary/20"}`}
                  />
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">
                "{t(text)}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                  {t(name).charAt(0)}
                </div>
                <span className="font-semibold text-sm">{t(name)}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
