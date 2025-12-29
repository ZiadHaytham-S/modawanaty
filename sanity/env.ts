export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-05-11'

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || ''

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || ''

export const useCdn = false

// Validate at runtime only when actually fetching data
export function validateSanityConfig() {
  if (!projectId) {
    throw new Error('Missing environment variable: NEXT_PUBLIC_SANITY_PROJECT_ID')
  }
  if (!dataset) {
    throw new Error('Missing environment variable: NEXT_PUBLIC_SANITY_DATASET')
  }
}
