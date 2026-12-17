import { motion } from "motion/react";
import { MapPin, Users, Maximize } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { useSiteContent } from "@/hooks/useSiteContent";

const icons = [MapPin, Maximize, Users];

export default function StadiumInfo() {
  const { features: stadiumFeatures, facilities } = useSiteContent("stadium");
  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Naše igralište" />

        <div className="space-y-8">
          {/* Stadium features grid */}
          <div className="grid sm:grid-cols-3 gap-4">
            {stadiumFeatures.map((feature, index) => {
              const Icon = icons[index % icons.length];
              return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-xl p-5"
              >
                <Icon
                  className="w-8 h-8 text-orange-500 mb-3"
                  strokeWidth={1.5}
                />
                <div className="font-display text-2xl font-bold text-gray-900 mb-1">
                  {feature.value}
                </div>
                <div className="font-semibold text-gray-900 mb-1">
                  {feature.label}
                </div>
                <div className="text-sm text-gray-600">
                  {feature.description}
                </div>
              </motion.div>
              );
            })}
          </div>

          {/* Facilities list */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 md:p-8 text-white"
          >
            <h3 className="font-display text-xl md:text-2xl font-bold mb-4">
              Infrastruktura
            </h3>
            <div className="grid md:grid-cols-2 gap-3">
              {facilities.map((facility, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                  <span className="text-white/95 leading-relaxed">
                    {facility}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
