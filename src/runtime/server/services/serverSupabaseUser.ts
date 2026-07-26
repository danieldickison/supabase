import type { JwtPayload } from '@supabase/supabase-js'
import type { H3Event } from 'h3'
import { serverSupabaseClaims } from './serverSupabaseClaims'

/**
 * @deprecated Use `serverSupabaseClaims()` instead. Despite the name, since v2 this
 * returns the JWT payload from `auth.getClaims()`, not a supabase `User` object —
 * the user id is the `sub` claim (there is no `id` field).
 */
export const serverSupabaseUser = async (event: H3Event): Promise<JwtPayload | null> => serverSupabaseClaims(event)
