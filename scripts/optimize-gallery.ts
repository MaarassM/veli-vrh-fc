// Jednokratno: smanji postojeće fotografije galerije i napravi sličice.
// Original se premješta u "originals/" (ne briše se), a redak dobiva novi URL.
// Pokretanje: npx tsx scripts/optimize-gallery.ts
import sharp from 'sharp'
import { createClient } from '@supabase/supabase-js'
import { mediaPath, thumbPath } from '../src/lib/media-paths'

const url = process.env.SUPABASE_URL?.trim()
const key = process.env.SUPABASE_SERVICE_KEY?.trim()
if (!url || !key) throw new Error('Treba SUPABASE_URL i SUPABASE_SERVICE_KEY')

const supabase = createClient(url, key)
const storage = supabase.storage.from('media')
const prefix = `${url}/storage/v1/object/public/media/`

const { data: rows, error } = await supabase.from('gallery_items').select('id, src').eq('type', 'image')
if (error) throw error

let before = 0
let after = 0
for (const row of rows as { id: string; src: string }[]) {
  const path = mediaPath(row.src)
  if (!path) continue
  if (path.endsWith('.webp')) {
    console.log(`preskačem ${path}`)
    continue
  }

  const { data: original, error: dlError } = await storage.download(path)
  if (dlError) throw new Error(`${path}: ${dlError.message}`)
  const input = Buffer.from(await original.arrayBuffer())

  const full = await sharp(input).rotate()
    .resize(2048, 2048, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82 }).toBuffer()
  const thumb = await sharp(input).rotate()
    .resize(800, 800, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 75 }).toBuffer()

  const newPath = path.replace(/\.[^./]+$/, '') + '.webp'
  for (const [p, buf] of [[newPath, full], [thumbPath(newPath), thumb]] as const) {
    const { error: upError } = await storage.upload(p, buf, { contentType: 'image/webp', upsert: true })
    if (upError) throw new Error(`${p}: ${upError.message}`)
  }

  const { error: updError } = await supabase.from('gallery_items').update({ src: prefix + newPath }).eq('id', row.id)
  if (updError) throw new Error(`${row.id}: ${updError.message}`)

  const { error: mvError } = await storage.move(path, `originals/${path}`)
  if (mvError) console.warn(`  original nije premješten (${path}): ${mvError.message}`)

  before += input.length
  after += full.length
  console.log(`${path}: ${(input.length / 1e6).toFixed(1)} MB → ${(full.length / 1e3).toFixed(0)} KB (sličica ${(thumb.length / 1e3).toFixed(0)} KB)`)
}

console.log(`\nUkupno: ${(before / 1e6).toFixed(1)} MB → ${(after / 1e6).toFixed(1)} MB`)
