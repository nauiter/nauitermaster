- Do not add custom `manualChunks` in vite.config.ts: splitting React from its dependents broke production load order and blanked the site.

- Contact submissions use the public `contact-submit` Cloud function with server validation and private storage; only the existing admin role may list them, to keep visitor data private.
- Owner notifications use `notifyOwner` server-side after saving; failed notifications must not discard a message or request a duplicate submission.
- Contact copy uses `useLanguage` and the existing cosmic tokens; retain Lucy and social contact channels.
