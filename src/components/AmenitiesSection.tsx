import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { UtensilsCrossed, Users, Sparkles, ConciergeBell, Wifi, HeadphonesIcon } from "lucide-react";
import restaurantImg from "@/assets/hotel-restaurant.jpg";
import meetingImg from "@/assets/hotel-meeting.jpg";

const amenities = [
  { icon: UtensilsCrossed, name: "amenities.restaurant", desc: "amenities.restaurant.desc", img: restaurantImg },
  { icon: Users, name: "amenities.meeting", desc: "amenities.meeting.desc", img: meetingImg },
  { icon: Sparkles, name: "amenities.housekeeping", desc: "amenities.housekeeping.desc" },
  { icon: ConciergeBell, name: "amenities.roomservice", desc: "amenities.roomservice.desc" },
  { icon: Wifi, name: "amenities.wifi", desc: "amenities.wifi.desc" },
  { icon: HeadphonesIcon, name: "amenities.frontdesk", desc: "amenities.frontdesk.desc" },
];

const AmenitiesSection = () => {
  const { t } = useLanguage();

  return (
    <section id="amenities" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3">— {t("nav.amenities")} —</p>
          <h2 className="text-3xl md:text-5xl font-bold">{t("amenities.title")}</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-8">
          {amenities.slice(0, 2).map(({ icon: Icon, name, desc, img }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-card border border-border rounded-2xl overflow-hidden group hover:border-primary/40 transition-all"
            >
              {img && (
                <div className="aspect-video overflow-hidden">
                  <img
                    src={img}
                    alt={t(name)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
              )}
              <div className="p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-base">{t(name)}</h3>
                  <p className="text-muted-foreground text-sm">{t(desc)}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {amenities.slice(2).map(({ icon: Icon, name, desc }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-card border border-border rounded-xl p-5 text-center hover:border-primary/40 hover:-translate-y-1 transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-sm mb-1">{t(name)}</h3>
              <p className="text-muted-foreground text-xs">{t(desc)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
