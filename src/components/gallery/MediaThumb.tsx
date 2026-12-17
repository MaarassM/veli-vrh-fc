import type { ImgHTMLAttributes } from 'react'
import { cleanUrl, thumbUrl } from '@/lib/media'

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & { src: string }

/** Prikazuje malu verziju slike; ako je nema, pada natrag na original. */
export default function MediaThumb({ src, ...props }: Props) {
  return (
    <img
      {...props}
      src={thumbUrl(src)}
      decoding="async"
      onError={e => {
        const img = e.currentTarget
        if (img.dataset.fallback) return
        img.dataset.fallback = '1'
        img.src = cleanUrl(src)
      }}
    />
  )
}
