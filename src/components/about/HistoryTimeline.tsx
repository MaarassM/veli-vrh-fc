import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import TimelineItem from "./TimelineItem";
import { useTimeline } from "@/hooks/useTimeline";

export default function HistoryTimeline() {
  const timelineEvents = useTimeline();
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  function updateArrows() {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [timelineEvents]);

  function scrollByCard(direction: 1 | -1) {
    const el = trackRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: "smooth" });
  }

  const arrowClass =
    "hidden md:flex absolute top-1/2 -translate-y-1/2 z-10 h-11 w-11 items-center justify-center rounded-full bg-white border border-gray-200 shadow-md text-gray-700 hover:text-orange-500 disabled:opacity-0 transition cursor-pointer";

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Povijest kluba"
          subtitle="Ključni trenuci NK Veli Vrh kroz godine"
        />

        <div className="relative">
          <button
            type="button"
            aria-label="Prethodno"
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            className={`${arrowClass} -left-5`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            ref={trackRef}
            onScroll={updateArrows}
            className="flex gap-4 overflow-x-auto overscroll-x-contain snap-x snap-mandatory scroll-px-4 sm:scroll-px-0 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {timelineEvents.map((event, index) => (
              <TimelineItem key={event.id} event={event} index={index} />
            ))}
          </div>

          <button
            type="button"
            aria-label="Sljedeće"
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            className={`${arrowClass} -right-5`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-2 text-center text-sm text-gray-400 md:hidden">Povucite za više →</p>
      </div>
    </section>
  );
}
