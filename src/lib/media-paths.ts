const PUBLIC_MEDIA_MARKER = '/storage/v1/object/public/media/'

/** Putanja unutar "media" bucketa, ili null ako URL nije iz našeg storagea. */
export function mediaPath(url: string): string | null {
  const clean = url.replace(/\s/g, '')
  const at = clean.indexOf(PUBLIC_MEDIA_MARKER)
  return at === -1 ? null : clean.slice(at + PUBLIC_MEDIA_MARKER.length)
}

export function thumbPath(path: string): string {
  return `thumbs/${path.replace(/\.[^./]+$/, '')}.webp`
}
