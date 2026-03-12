import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import museumImg from "@/assets/attraction-museum.jpg";
import shegerImg from "@/assets/attraction-sheger.jpg";
import entotoImg from "@/assets/attraction-entoto.jpg";

const attractions = [
  { img: museumImg, name: "attractions.museum.name", desc: "attractions.museum.desc" },
  { img: shegerImg, name: "attractions.sheger.name", desc: "attractions.sheger.desc" },
  { img: entotoImg, name: "attractions.entoto.name", desc: "attractions.entoto.desc" },
];

const AttractionsSection = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-32 bg-card/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3">— {t("nav.about")} —</p>
          <h2 className="text-3xl md:text-5xl font-bold">{t("attractions.title")}</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {attractions.map(({ img, name, desc }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-card border border-border rounded-2xl overflow-hidden group hover:border-primary/40 hover:-translate-y-1 transition-all"
            >
              <div className="aspect-[3/2] overflow-hidden">
                <img
                  src={img}
                  alt={t(name)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold text-base">{t(name)}</h3>
                </div>
                <p className="text-muted-foreground text-sm">{t(desc)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AttractionsSection;
