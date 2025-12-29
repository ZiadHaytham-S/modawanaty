import createImageUrlBuilder from '@sanity/image-url'
import type { Image } from 'sanity'

import { dataset, projectId } from '../env'

const imageBuilder = createImageUrlBuilder({
  projectId: projectId || '',
  dataset: dataset || '',
})

const FALLBACK_IMAGE = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNzIwIiBoZWlnaHQ9IjQ0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNzIwIiBoZWlnaHQ9IjQ0MCIgZmlsbD0iI2RkZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiMwMDAiPkltYWdlIE5vdCBBdmFpbGFibGU8L3RleHQ+PC9zdmc+'

export const urlForImage = (source: Image | undefined): string => {
  if (!source) return FALLBACK_IMAGE

  // If the image is a freshly uploaded file, Sanity may expose a temporary
  // preview image under `._upload.previewImage` (data URL). Prefer that to
  // avoid builder errors during upload flow.
  const anySource = source as any
  if (anySource?._upload?.previewImage) {
    return anySource._upload.previewImage as string
  }

  // If asset reference exists, use the image builder. Guard with try/catch
  // because malformed objects can cause the builder to throw.
  try {
    return imageBuilder?.image(source).auto('format').fit('max').url() || FALLBACK_IMAGE
  } catch (err) {
    // Fallback: if there's an asset._ref string, try to build a minimal object
    const assetRef = anySource?.asset?._ref || anySource?._ref
    if (assetRef && typeof assetRef === 'string') {
      try {
        return imageBuilder?.image({ asset: { _ref: assetRef } }).auto('format').fit('max').url() || FALLBACK_IMAGE
      } catch (e) {
        return FALLBACK_IMAGE
      }
    }
    return FALLBACK_IMAGE
  }
}
