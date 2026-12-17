import { motion } from 'motion/react'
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
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="relative flex items-start gap-4 md:gap-6"
    >
      <div className="flex-shrink-0 w-20 md:w-24">
        <div className="bg-orange-500 text-white font-display font-bold md:text-lg px-3 py-1.5 rounded-lg text-center shadow">
          {event.year}
        </div>
      </div>

      <div className="flex-1 bg-white border border-gray-200 rounded-xl p-4 md:p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-1.5">
          <h3 className="font-display font-semibold text-lg text-gray-900">{event.title}</h3>
          <Badge variant={event.category === 'achievement' ? 'success' : 'default'}>
            {categoryLabels[event.category]}
          </Badge>
        </div>
        <p className="text-gray-600 leading-relaxed">{event.description}</p>
      </div>
    </motion.div>
  )
}
