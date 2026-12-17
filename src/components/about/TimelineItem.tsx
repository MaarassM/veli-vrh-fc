import type { TimelineEvent } from '@/types'
import Badge from '@/components/ui/Badge'

interface TimelineItemProps {
  event: TimelineEvent
  index: number
}

const categoryLabels = {
  founding: 'Osnivanje',
  achievement: 'Uspjeh',
  milestone: 'Prekretnica',
  infrastructure: 'Infrastruktura',
}

export default function TimelineItem({ event, index }: TimelineItemProps) {
  return (
    <article
      className="relative snap-start shrink-0 w-[85%] sm:w-[320px] flex flex-col"
      aria-label={`${event.year}: ${event.title}`}
    >
      {/* Vodoravna crta koja spaja godine */}
      <div className="relative h-10 flex items-center">
        <div className={`absolute top-1/2 h-0.5 bg-orange-500/30 ${index === 0 ? 'left-4' : '-left-4'} right-0`} />
        <div className="relative bg-orange-500 text-white font-display font-bold text-lg px-3 py-1 rounded-lg shadow">
          {event.year}
        </div>
      </div>

      <div className="mt-3 flex-1 bg-gray-50 border border-gray-200 rounded-xl p-5">
        <div className="mb-2">
          <Badge variant={event.category === 'achievement' ? 'success' : 'default'}>
            {categoryLabels[event.category]}
          </Badge>
        </div>
        <h3 className="font-display font-semibold text-lg text-gray-900 mb-1.5">{event.title}</h3>
        <p className="text-gray-600 leading-relaxed text-[15px]">{event.description}</p>
      </div>
    </article>
  )
}
