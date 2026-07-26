import type { JwtPayload } from '@supabase/supabase-js'
import type { H3Event } from 'h3'
import { createError } from 'h3'
import { serverSupabaseClient } from '../services/serverSupabaseClient'

/**
 * JWT claims (`JwtPayload`) for the request's session, or `null` when unauthenticated.
 * Verified via `auth.getClaims()`.
 *
 * Note this is a raw JWT payload, not a supabase `User` object:
 * - the user id is the standard `sub` claim (there is no `id` field)
 * - custom claims live in `app_metadata` / `user_metadata`
 */
export const serverSupabaseClaims = async (event: H3Event): Promise<JwtPayload | null> => {
  const client = await serverSupabaseClient(event)

  const { data, error } = await client.auth.getClaims()
  if (error) {
    throw createError({ statusMessage: error?.message })
  }

  return data?.claims ?? null
}
