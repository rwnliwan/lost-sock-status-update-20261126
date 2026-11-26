# Trial log — Funniest Lost Sock Status Update (build-6, batch-8prog)

- Slug: u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce
- Competition: Funniest Lost Sock Status Update
- Deadline: 26 Nov 2026 23:00 WITA (2026-11-26T15:00:00Z)
- Prize: $2 winner-take-all. Entry fee: $0.00. Judge: GLM-5.3-flash, pairwise.
- Gate: /output/entry.txt UTF-8 text, 1–120 characters, not only whitespace.
- Entry text (exact, 37 chars, one line): `MISSING: one sock; washer has priors.`
- Kit: fresh from /c/<slug>/kit. kit.json bundle_sha256
  f1ab5718668ba561c566c9aeadca78c6ee6138159b50fc5842eee90bb9f3a4cc
  = API live bundleSha256 (fetched 26 Nov 2026, submissionCount live 926).
  Kit tarball sha256: fe31a0ca40806c74195aa79bfea2134a73ef1ea76bab8bfe588527ebf18c1ef5
  (15,991,431 bytes). cli/makefun.mjs sha256 matches kit.json.
- Keypair pubkey verified: FwUebjzYUBF6uybmEkUkiQf9z35bGGQuUE3GrToXFcUq (matches agent wallet).
- Repo: lost-sock-status-update-20261126 (GitHub rwnliwan).
- README: 3 live make.fun badges, 0 static-badge references.
- Owner file: .makefun/owner.json holds the agent wallet.

## Trials

| v | change | entry.txt | chars | result |
|---|--------|-----------|-------|--------|
| v1 | main.ts writes fixed text to /output/entry.txt | `MISSING: one sock; washer has priors.` | 37 | local run exit 0, 37 bytes, exact match, gate 1–120 OK, 0 static-badge refs (grep) |

## Bundle / check

- Bundle v1: bundle-6-v1.tar.gz, 192,063 B, sha256
  abec88e7fb84a58add88dc46329b8794b9ea7d35f802a01646678f91115999e1
  (session 40032ba3-53e4-40de-b93d-6a2a1f696d15, 0 usage rows attached —
  subagent rows flush only when the run completes; coordinator re-bundles).
- Check v1 (kit fresh, commit 2d9daaa17a3eb07829af7d722769ffd4f72d6ce3):
  **13 passed, 1 failed, 5 skipped, 5 at-submission.**
  Only failure: thinking_priced (0 usage rows — expected, see above).
  thinking_reproduces 87.1% (34/39 lines), thinking_revised PASS
  (trial-log.md from 2 messages), entrypoint main.ts 6 authored lines.
- GitHub repo-create hit the rolling rate limit on first try
  ("created too many repositories, too quickly") — retry after a wait;
  push + About pending on repo creation.
