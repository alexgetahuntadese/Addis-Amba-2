import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Phone, Bed, Users, Maximize } from "lucide-react";
import room1 from "@/assets/hotel-room1.png";
import room2 from "@/assets/hotel-room2.jpg";

const PHONE = "tel:+251911397256";

const RoomsSection = () => {
  const { t } = useLanguage();

  const rooms = [
    {
      img: room1,
      name: "rooms.standard.name",
      desc: "rooms.standard.desc",
      features: [
        { icon: Bed, label: "Single Bed" },
        { icon: Users, label: "1 Guest" },
        { icon: Maximize, label: "18m²" },
      ],
    },
    {
      img: room2,
      name: "rooms.double.name",
      desc: "rooms.double.desc",
      features: [
        { icon: Bed, label: "Double Bed" },
        { icon: Users, label: "2 Guests" },
        { icon: Maximize, label: "24m²" },
      ],
    },
  ];

  return (
    <section id="rooms" className="py-20 md:py-32 bg-card/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3">— {t("nav.rooms")} —</p>
          <h2 className="text-3xl md:text-5xl font-bold">{t("rooms.title")}</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {rooms.map(({ img, name, desc, features }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="bg-card border border-border rounded-3xl overflow-hidden group hover:border-primary/40 transition-all hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={img}
                  alt={t(name)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{t(name)}</h3>
                <p className="text-muted-foreground mb-4 text-sm">{t(desc)}</p>

                {/* Room features */}
                <div className="flex gap-4 mb-5">
                  {features.map(({ icon: Icon, label }) => (
                    <div key={label} className="flex items-center gap-1.5 text-muted-foreground text-xs">
                      <Icon className="w-3.5 h-3.5 text-primary" />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={PHONE}
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-semibold hover:bg-primary/90 transition-all hover:scale-105"
                >
                  <Phone className="w-4 h-4" />
                  {t("rooms.book")}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoomsSection;
