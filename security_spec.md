# Security Specification — Wedding Planning App

## 1. Data Invariants
1. A `CoupleProfile` document at `/couples/{coupleId}` can only be read, created, or updated by the verified authenticated user whose `request.auth.uid == coupleId`.
2. `ownerId` and `createdAt` on `/couples/{coupleId}` are immutable after creation; `createdAt` and `updatedAt` must equal `request.time`.
3. A `CategoryPlan` document at `/couples/{coupleId}/plans/{categoryId}` can only exist when its parent `/couples/{coupleId}` exists and `categoryId` is one of the 8 valid wedding categories (`venue`, `rings`, `attire`, `prewedding`, `favors`, `photoVideo`, `cards`, `extras`).
4. `ownerId` and `categoryId` on `CategoryPlan` are immutable and must match path variables and `request.auth.uid`.
5. All strings, numbers, and lists are strictly bounded in size and type; arbitrary shadow fields are rejected via `hasAll` / `hasOnly` and `affectedKeys().hasOnly`.

## 2. Dirty Dozen Adversarial Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated read on `/couples/user123`.
2. Cross-user read on `/couples/otherUserUid` by signed-in user `user123`.
3. Unverified email user (`email_verified: false`) attempting to create `/couples/user123`.
4. Shadow field injection (`isAdmin: true` or `vip: true`) on `/couples/user123` create.
5. Identity spoofing (`ownerId: "victimUid"`) inside `/couples/user123` payload.
6. Client-forged timestamp (`createdAt: Timestamp(2020-01-01)`) instead of `request.time`.
7. Oversized `partner1FirstName` (> 60 chars) resource-poisoning attempt.
8. Invalid `timeline` enum (`"next_week"`) on `/couples/user123`.
9. Attempt to mutate immutable `ownerId` or `createdAt` on `/couples/user123` update.
10. Invalid `categoryId` path (`/couples/user123/plans/hacking_cat`) creation.
11. Unbounded `selectedLocations` array (> 10 items) on `CategoryPlan` write.
12. Cross-user `list` query on `/couples/otherUserUid/plans` by `user123`.
