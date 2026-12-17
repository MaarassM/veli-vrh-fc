import { mediaPath, thumbPath } from './media-paths'

export { mediaPath, thumbPath }

// Vercel varijabla je spremljena s novim redom na kraju, pa je čistimo.
const SUPABASE_URL = String(import.meta.env.VITE_SUPABASE_URL ?? '').trim()

export const MEDIA_URL_PREFIX = `${SUPABASE_URL}/storage/v1/object/public/media/`

export function cleanUrl(url: string): string {
  return url.replace(/\s/g, '')
}

export function thumbUrl(src: string): string {
  const path = mediaPath(src)
  return path ? MEDIA_URL_PREFIX + thumbPath(path) : cleanUrl(src)
}

export const FULL_SIZE = 2048
export const THUMB_SIZE = 800

/** Smanjuje fotografiju u pregledniku prije uploada (WebP, ili JPEG gdje WebP nije podržan). */
export async function resizeImage(file: Blob, maxSize: number, quality: number): Promise<Blob> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()

  const toBlob = (type: string) =>
    new Promise<Blob | null>(resolve => canvas.toBlob(resolve, type, quality))
  const webp = await toBlob('image/webp')
  if (webp && webp.type === 'image/webp') return webp
  const jpeg = await toBlob('image/jpeg')
  if (!jpeg) throw new Error('Smanjivanje slike nije uspjelo')
  return jpeg
}
