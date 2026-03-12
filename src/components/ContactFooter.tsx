import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Phone, MapPin, Globe, Mail } from "lucide-react";

const PHONE = "tel:+251911397256";

const ContactFooter = () => {
  const { t } = useLanguage();

  return (
    <>
      <section id="contact" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3">— {t("nav.contact")} —</p>
            <h2 className="text-3xl md:text-5xl font-bold">{t("contact.title")}</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto bg-card border border-border rounded-2xl p-8 md:p-10"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t("contact.address")}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t("contact.phone")}</p>
                  <a href={PHONE} className="text-primary font-semibold hover:underline">
                    +251 911 397 256
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <a
                    href="https://addisambahotel.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-semibold hover:underline"
                  >
                    addisambahotel.com
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <a
                href={PHONE}
                className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-4 rounded-full font-semibold hover:bg-primary/90 transition-colors text-center"
              >
                <Phone className="w-5 h-5" />
                {t("contact.call")}
              </a>
              <a
                href="https://addisambahotel.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 border border-primary/30 text-primary px-6 py-4 rounded-full font-semibold hover:bg-primary/10 transition-colors text-center"
              >
                <Globe className="w-5 h-5" />
                {t("contact.visit")}
              </a>
            </div>
          </motion.div>

          {/* Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-4xl mx-auto mt-12"
          >
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-lg">
              <div className="aspect-video w-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.7885530959547!2d38.7525!3d9.0100!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85f0f9a06d7d%3A0x3c6b5f8a4d8e1f5a!2sAddis%20Ababa!5e0!3m2!1sen!2set!4v1704060800000!5m2!1sen!2set"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Addis Amba Hotel Location"
                  className="w-full h-full"
                />
              </div>
              <div className="p-4 bg-card border-t border-border">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="text-sm">{t("contact.mapHint")}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xl font-bold mb-1">
            <span className="gold-gradient">ADDIS AMBA HOTEL</span>
          </p>
          <p className="text-muted-foreground text-sm mb-3 font-ethiopic">{t("footer.tagline")}</p>
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} Addis Amba Hotel. {t("footer.rights")}
          </p>
        </div>
      </footer>
    </>
  );
};

export default ContactFooter;
