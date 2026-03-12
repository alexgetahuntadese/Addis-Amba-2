import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { MapPin, DollarSign, Heart, Star } from "lucide-react";
import loungeImg from "@/assets/hotel-lounge.jpg";

const AboutSection = () => {
  const { t } = useLanguage();

  const highlights = [
    { icon: DollarSign, key: "about.highlight1" },
    { icon: MapPin, key: "about.highlight2" },
    { icon: Heart, key: "about.highlight3" },
  ];

  return (
    <section id="about" className="py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl shadow-primary/10">
              <img src={loungeImg} alt="Hotel lounge" className="w-full h-full object-cover" />
            </div>
            {/* Floating rating card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute -bottom-6 -right-4 md:right-6 bg-card border border-border rounded-2xl p-4 shadow-xl backdrop-blur-md"
            >
              <div className="flex gap-0.5 mb-1">
                {[1, 2, 3].map((i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
                <Star className="w-5 h-5 fill-primary/60 text-primary" />
                <Star className="w-5 h-5 text-primary/30" />
              </div>
              <p className="text-foreground font-bold text-xl">3.8</p>
              <p className="text-muted-foreground text-xs">{t("about.rating")}</p>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3">— {t("nav.about")} —</p>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">{t("about.title")}</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">{t("about.desc")}</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {highlights.map(({ icon: Icon, key }, i) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="bg-card border border-border rounded-xl p-5 text-center hover:border-primary/40 transition-all hover:-translate-y-1"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-sm">{t(key)}</h3>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
