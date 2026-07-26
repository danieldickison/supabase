import type { JwtPayload } from '@supabase/supabase-js'
import { useState, type Ref } from '#imports'

/**
 * Reactive JWT claims (`JwtPayload`) for the current session, or `null` when signed out.
 * Populated from `auth.getClaims()` by the server and client plugins.
 *
 * Note this is a raw JWT payload, not a supabase `User` object:
 * - the user id is the standard `sub` claim (there is no `id` field)
 * - custom claims live in `app_metadata` / `user_metadata`
 *
 * The deprecated `useSupabaseUser()` returns the same state.
 */
export const useSupabaseClaims = (): Ref<JwtPayload | null> => useState<JwtPayload | null>('supabase_user', () => null)
