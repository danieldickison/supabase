---
title: useSupabaseClaims
description: Access the JWT claims of the authenticated user with the useSupabaseClaims composable
---

Once logged in, you can [auto-import](https://nuxt.com/docs/guide/directory-structure/composables) the session's JWT claims everywhere inside your vue files. The ref holds the [`JwtPayload`](https://supabase.com/docs/guides/auth/jwt-fields) returned by `auth.getClaims()`, or `null` when signed out.

```vue
<script setup>
const claims = useSupabaseClaims()

// The user id is the standard JWT `sub` claim
const userId = computed(() => claims.value?.sub)
</script>
```

::warning
The value is a raw JWT payload, **not** a supabase `User` object. In particular there is no `id` field — the user id is the `sub` claim — and custom claims live in `app_metadata` / `user_metadata`. See the [JWT fields reference](https://supabase.com/docs/guides/auth/jwt-fields).
::

`useSupabaseClaims` returns the same reactive state as [`useSupabaseUser`](/composables/usesupabaseuser), which is kept for backward compatibility.

## Auth middleware

You can protect your authenticated routes by creating a custom middleware in your project, here is an example:

```ts [middleware/auth.ts]
export default defineNuxtRouteMiddleware((to, _from) => {
  const claims = useSupabaseClaims()

  if (!claims.value) {
    return navigateTo('/login')
  }
})
```

Then you can reference your middleware in your page with:

```ts [pages/dashboard.vue]
definePageMeta({
  middleware: 'auth'
})
```

Learn more about [Nuxt middleware](https://nuxt.com/docs/guide/directory-structure/middleware) and [definePageMeta](https://nuxt.com/docs/guide/directory-structure/pages#page-metadata).
