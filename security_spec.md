# Learning Academy LMS — Zero-Trust Security Specification

## 1. Core Data Invariants
1. **Strict Ownership Isolation (`/academyUsers/{userId}`)**: A learner can ONLY read or write documents rooted under their own verified `request.auth.uid` (`request.auth.token.email_verified == true`). Another authenticated user receives `PERMISSION_DENIED`.
2. **Master Gate Relational Sync**: Both `/enrollments/{courseId}` and `/certificates/{certificateId}` verify parent existence and ownership via `get(/databases/$(database)/documents/academyUsers/$(userId)).data.userId == request.auth.uid` on writes.
3. **Immutable Credentials (`certificates`)**: Certificates require `examScore >= 80 && examScore <= 100` on `create` and strictly deny any subsequent `update` or `delete`.
4. **No PII Leakage (`academyCohort`)**: Cohort entries strictly prohibit email, phone, quiz answers, or project notes via `keys().hasOnly(...)`.
5. **Terminal State Lock (`enrollments`)**: Once `status == 'completed'`, further mutations are blocked (`existing().status != 'completed'`).
6. **Temporal Integrity**: All `enrolledAt`, `issuedAt`, and `updatedAt` timestamps must equal `request.time`.

## 2. "Dirty Dozen" Adversarial Payloads (Must All Return `PERMISSION_DENIED`)
1. **Cross-Tenant Profile Read**: User B (`uid_B`) calls `get(/academyUsers/uid_A)` -> Denied (`userId != request.auth.uid`).
2. **Cross-Tenant Enrollment Write**: User B attempts `setDoc(/academyUsers/uid_A/enrollments/course-mastery-all)` even if payload says `userId: uid_B` -> Denied (path `userId` mismatch).
3. **Identity Spoofing**: User A sends `userId: "uid_victim"` in payload under `/academyUsers/uid_A` -> Denied (`data.userId == request.auth.uid`).
4. **Shadow / Ghost Field Injection**: User A adds `isAdmin: true` or `email: "leak@test.com"` to profile/cohort doc -> Denied (`keys().hasOnly(...)`).
5. **Fake Passing Certificate Below Threshold**: User A tries to create a certificate with `examScore: 45` -> Denied (`examScore >= 80`).
6. **Certificate Tampering After Issuance**: User A tries `updateDoc` on an existing certificate to boost `examScore` from `84` to `100` -> Denied (`allow update: if false`).
7. **Post-Completion Enrollment Mutation**: User A tries modifying `completedLessons` after `status == 'completed'` -> Denied (`existing().status != 'completed'`).
8. **Backdated Timestamp Spoofing**: User A sends a custom client `Date` for `enrolledAt` instead of `serverTimestamp()` -> Denied (`data.enrolledAt == request.time`).
9. **ID Poisoning / Resource Exhaustion**: Attacker passes a 500-char string as `{courseId}` or `displayName` -> Denied (`isValidId()` and `.size() <= MAX`).
10. **Array Flood Attack**: Attacker sends 200 entries inside `completedLessons` -> Denied (`completedLessons.size() <= 24`).
11. **Unverified Email Bypass**: Unauthenticated or `email_verified == false` token tries write/read -> Denied.
12. **Cohort List Hijacking**: User B tries to overwrite `/academyCohort/uid_A` -> Denied (`memberId == request.auth.uid`).
