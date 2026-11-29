---
"@eudi-verify/server": minor
---

Upgrade `@openeudi/openid4vp` to 0.21.0 and `@openeudi/core` to 0.9.0.

- HAIP: a self-signed leaf in `haip.certificateChain` is now refused. Set `haip.allowSelfSignedCertificate: true` for local labs and tests.
- SD-JWT VC presentations must carry `typ: dc+sd-jwt`; a missing or legacy `vc+sd-jwt` header is refused.
- An encrypted wallet error response (OpenID4VP 1.0 §8.5) now fails with the wallet's `error` and `error_description` instead of a misleading missing-`vp_token` error.
- Removes the `@sd-jwt/decode` dependency (GHSA-f9j6-8p6x-r9j6) and picks up the upstream trusted-list XML signature wrapping fix.
