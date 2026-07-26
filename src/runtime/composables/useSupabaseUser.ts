import type { JwtPayload } from '@supabase/supabase-js'
import type { Ref } from '#imports'
import { useSupabaseClaims } from './useSupabaseClaims'

/**
 * @deprecated Use `useSupabaseClaims()` instead. Despite the name, since v2 this
 * returns the JWT payload from `auth.getClaims()`, not a supabase `User` object —
 * the user id is the `sub` claim (there is no `id` field).
 */
export const useSupabaseUser = (): Ref<JwtPayload | null> => useSupabaseClaims()
