import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import { MAPS_EMBED_URL, MAPS_URL } from "@/data/contact";

export default function MapPlaceholder() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6 text-center"
        >
          <div className="inline-flex items-center gap-2 text-orange-500 mb-2">
            <MapPin className="w-6 h-6" />
            <h3 className="font-display text-2xl md:text-3xl font-bold text-gray-900">
              Pronađite nas
            </h3>
          </div>
          <p className="text-gray-600">
            NK Veli Vrh • Veli Vrh 1, 52100 Pula, Hrvatska
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative rounded-2xl overflow-hidden shadow-xl aspect-video md:aspect-[21/9]"
        >
          <iframe
            src={MAPS_EMBED_URL}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="NK Veli Vrh Location"
            className="absolute inset-0 w-full h-full"
          />
        </motion.div>

        {/* Additional info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 text-center"
        >
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 font-semibold transition-colors"
          >
            <MapPin className="w-4 h-4" />
            Otvori u Google Maps
          </a>
        </motion.div>
      </div>
    </section>
  );
}
