import { useState } from "react";
import { ChevronDown } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import TimelineItem from "./TimelineItem";
import { useTimeline } from "@/hooks/useTimeline";

const COLLAPSED_COUNT = 4;

export default function HistoryTimeline() {
  const timelineEvents = useTimeline();
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? timelineEvents : timelineEvents.slice(0, COLLAPSED_COUNT);
  const hidden = timelineEvents.length - visible.length;

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Povijest kluba"
          subtitle="Ključni trenuci NK Veli Vrh kroz godine"
        />

        <div className="relative">
          <div className="absolute left-[2.5rem] md:left-[3rem] top-0 bottom-0 w-0.5 bg-orange-500/30" />
          <div className="space-y-4">
            {visible.map((event, index) => (
              <TimelineItem key={event.id} event={event} index={index % COLLAPSED_COUNT} />
            ))}
          </div>
        </div>

        {timelineEvents.length > COLLAPSED_COUNT && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setExpanded(e => !e)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-2 font-semibold text-orange-500 hover:text-orange-600 transition-colors cursor-pointer"
            >
              {expanded ? "Prikaži manje" : `Prikaži cijelu povijest (još ${hidden})`}
              <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
