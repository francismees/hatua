# Database Tests

Phase 2 should add tests that prove:

- A parent cannot read another family's children, content, messages, pickup contacts, or subscription.
- A teacher cannot read another school's classes or children.
- A teacher cannot see another teacher's direct message threads unless assigned by policy.
- A director cannot mutate guardian permissions or parent subscription records.
- Hatua internal admin can read billing data but not child content without support impersonation.
- Sensitive content never becomes feed-eligible.

