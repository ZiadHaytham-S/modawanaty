import { createClient } from 'next-sanity'

import { apiVersion, dataset, projectId, useCdn, validateSanityConfig } from '../env'

// Validate config at runtime
validateSanityConfig()

export const client = createClient({
  apiVersion,
  dataset,
  projectId,
  useCdn,
})
