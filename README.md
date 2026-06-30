# harnessaas-live-verify-fixtures

Synthetic, zero-PII fixtures used to live-verify HarnessaaS verticals against the
deployed Cloud Run service. No real customer code or data. See `cognitum-one/harnessaas`.

Branches:
- `main` — test-generation (ADR-0013) fixture: a tiny calc module with partial coverage.
- `migration-fixture` — dependency-migration (ADR-0012) fixture: a package.json pinned
  to an outdated dependency version, to be bumped.
