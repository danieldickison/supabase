import { createError } from 'h3'
import type { Database } from '~~/types/database.types'
import { serverSupabaseClaims, serverSupabaseClient } from '#supabase/server'

export default defineEventHandler(async (event) => {
  const user = await serverSupabaseClaims(event)
  const client = await serverSupabaseClient<Database>(event)

  const { data, error } = await client.from('tasks').select('id, title, completed').eq('user', user!.sub).order('created_at')
  if (error) {
    throw createError({ statusMessage: error.message })
  }

  return data
})
