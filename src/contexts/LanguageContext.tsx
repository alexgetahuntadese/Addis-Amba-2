import React, { createContext, useContext, useState } from "react";

type Language = "en" | "am";

interface LanguageContextType {
  lang: Language;
  toggle: () => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Language, string>> = {
  "nav.home": { en: "Home", am: "መነሻ" },
  "nav.about": { en: "About", am: "ስለ እኛ" },
  "nav.rooms": { en: "Rooms", am: "ክፍሎች" },
  "nav.amenities": { en: "Amenities", am: "አገልግሎቶች" },
  "nav.gallery": { en: "Gallery", am: "ጋለሪ" },
  "nav.reviews": { en: "Reviews", am: "ግምገማዎች" },
  "nav.contact": { en: "Contact", am: "አግኙን" },
  "nav.book": { en: "Book Now", am: "አሁን ያዝ" },

  "hero.title": { en: "Addis Amba Hotel", am: "አዲስ አምባ ሆቴል" },
  "hero.subtitle": { en: "Your Home in the Heart of Addis Ababa", am: "በአዲስ አበባ ልብ ውስጥ ቤትዎ" },
  "hero.cta": { en: "Book Your Stay", am: "ቆይታዎን ያስይዙ" },
  "hero.explore": { en: "Explore", am: "ያስሱ" },

  "about.title": { en: "Welcome to Addis Amba", am: "እንኳን ወደ አዲስ አምባ በደህና መጡ" },
  "about.desc": {
    en: "Addis Amba Hotel is a budget-friendly accommodation in the heart of Addis Ababa offering simple, comfortable rooms and basic guest services. Ideal for travelers looking for affordable lodging within the city.",
    am: "አዲስ አምባ ሆቴል በአዲስ አበባ ልብ ውስጥ የሚገኝ ተመጣጣኝ ዋጋ ያለው ማረፊያ ሲሆን ቀላል፣ ምቹ ክፍሎችን እና መሰረታዊ የእንግዶች አገልግሎቶችን ይሰጣል። በከተማው ውስጥ ተመጣጣኝ ዋጋ ያለው ማረፊያ ለሚፈልጉ ተጓዦች ተስማሚ ነው።"
  },
  "about.highlight1": { en: "Budget Friendly", am: "ተመጣጣኝ ዋጋ" },
  "about.highlight2": { en: "Central Location", am: "ማዕከላዊ ቦታ" },
  "about.highlight3": { en: "Friendly Staff", am: "ተግባቢ ሰራተኞች" },
  "about.rating": { en: "Guest Rating", am: "የእንግዳ ደረጃ" },

  "rooms.title": { en: "Our Rooms", am: "ክፍሎቻችን" },
  "rooms.standard.name": { en: "Standard Single Room", am: "መደበኛ ነጠላ ክፍል" },
  "rooms.standard.desc": { en: "Cozy room with basic furnishings, ideal for solo travelers.", am: "መሰረታዊ የቤት እቃዎች ያሉት ምቹ ክፍል፣ ለብቻ ተጓዦች ተስማሚ።" },
  "rooms.double.name": { en: "Double / Twin Room", am: "ድርብ / መንትያ ክፍል" },
  "rooms.double.desc": { en: "Spacious options for couples or friends with simple decor and natural light.", am: "ለባልና ሚስት ወይም ለጓደኞች ቀላል ማስዋብ እና ተፈጥሯዊ ብርሃን ያላቸው ሰፊ አማራጮች።" },
  "rooms.book": { en: "Book This Room", am: "ይህን ክፍል ያዝ" },

  "amenities.title": { en: "Hotel Amenities", am: "የሆቴል አገልግሎቶች" },
  "amenities.restaurant": { en: "Restaurant", am: "ምግብ ቤት" },
  "amenities.restaurant.desc": { en: "Local & international cuisine", am: "የሀገር ውስጥ እና ዓለም አቀፍ ምግቦች" },
  "amenities.meeting": { en: "Meeting Hall", am: "የስብሰባ አዳራሽ" },
  "amenities.meeting.desc": { en: "Events & gatherings (80-100 people)", am: "ዝግጅቶች እና ስብሰባዎች (80-100 ሰዎች)" },
  "amenities.housekeeping": { en: "Housekeeping", am: "የክፍል ጽዳት" },
  "amenities.housekeeping.desc": { en: "Daily room cleaning", am: "ዕለታዊ የክፍል ጽዳት" },
  "amenities.roomservice": { en: "Room Service", am: "የክፍል አገልግሎት" },
  "amenities.roomservice.desc": { en: "Limited hour service", am: "በተወሰነ ሰዓት አገልግሎት" },
  "amenities.wifi": { en: "Wi-Fi", am: "ዋይ-ፋይ" },
  "amenities.wifi.desc": { en: "Internet connectivity", am: "የኢንተርኔት ግንኙነት" },
  "amenities.frontdesk": { en: "Front Desk", am: "ፍሮንት ዴስክ" },
  "amenities.frontdesk.desc": { en: "24/7 assistance", am: "24/7 እርዳታ" },

  "gallery.title": { en: "Gallery", am: "ጋለሪ" },

  "reviews.title": { en: "Guest Reviews", am: "የእንግዶች ግምገማዎች" },
  "reviews.1.name": { en: "Abebe Tadesse", am: "አበበ ታደሰ" },
  "reviews.1.text": { en: "Friendly and respectful staff. The service was great for the price. I would definitely recommend this hotel for budget travelers.", am: "ተግባቢ እና አክባሪ ሰራተኞች። አገልግሎቱ ለዋጋው ጥሩ ነበር። ለተመጣጣኝ ዋጋ ተጓዦች ይህን ሆቴል በእርግጠኝነት እመክራለሁ።" },
  "reviews.2.name": { en: "Sara Mengistu", am: "ሳራ መንግስቱ" },
  "reviews.2.text": { en: "Decent accommodation with a central location. The restaurant serves delicious local food. Great value for money!", am: "ማዕከላዊ ቦታ ያለው ጥሩ ማረፊያ። ምግብ ቤቱ ጣፋጭ የአገር ውስጥ ምግብ ያቀርባል። ለገንዘብ ጥሩ ዋጋ!" },
  "reviews.3.name": { en: "Daniel Bekele", am: "ዳንኤል በቀለ" },
  "reviews.3.text": { en: "A comfortable stay with all the basics covered. The staff went above and beyond to make us feel welcome. Will come back again.", am: "ሁሉም መሰረታዊ ነገሮች የተሟሉበት ምቹ ቆይታ። ሰራተኞቹ እንድንቀበል ከሚጠበቅባቸው በላይ ሰሩ። እንደገና እመጣለሁ።" },

  "attractions.title": { en: "Nearby Attractions", am: "አቅራቢያ ያሉ መስህቦች" },
  "attractions.museum.name": { en: "National Museum of Ethiopia", am: "የኢትዮጵያ ብሔራዊ ሙዚየም" },
  "attractions.museum.desc": { en: "Historical museum with famous fossils & art", am: "ታዋቂ ቅሪተ አካላት እና ጥበብ ያለበት ታሪካዊ ሙዚየም" },
  "attractions.sheger.name": { en: "Sheger Park", am: "ሸገር ፓርክ" },
  "attractions.sheger.desc": { en: "Urban park with lake & gardens", am: "ሐይቅ እና የአትክልት ስፍራዎች ያሉት ከተማ ፓርክ" },
  "attractions.entoto.name": { en: "Entoto Natural Park", am: "እንጦጦ ተፈጥሯዊ ፓርክ" },
  "attractions.entoto.desc": { en: "Scenic highland natural park", am: "ውብ የደጋ ተፈጥሯዊ ፓርክ" },

  "contact.title": { en: "Contact Us", am: "አግኙን" },
  "contact.address": { en: "Addis Ababa, Addis Abeba, Ethiopia", am: "አዲስ አበባ፣ ኢትዮጵያ" },
  "contact.phone": { en: "Phone", am: "ስልክ" },
  "contact.call": { en: "Call Now", am: "አሁን ይደውሉ" },
  "contact.visit": { en: "Visit Website", am: "ድረ-ገጽ ይጎብኙ" },
  "contact.mapHint": { en: "Click to view larger map on Google Maps", am: "በጉግል ካርታ ላይ የበለጠ ካርታ ለማየት ጠቅ ያድርጉ" },

  "footer.rights": { en: "All rights reserved.", am: "ሁሉም መብቶች የተጠበቁ ናቸው።" },
  "footer.tagline": { en: "Your Home in Addis Ababa", am: "በአዲስ አበባ ቤትዎ" },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>("en");

  const toggle = () => setLang((prev) => (prev === "en" ? "am" : "en"));

  const t = (key: string): string => {
    return translations[key]?.[lang] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
