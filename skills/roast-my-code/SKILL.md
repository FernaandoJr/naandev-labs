---
name: roast-my-code
description: Review diffs, branches, files, refactors, or codebases for structural regressions, spaghetti logic, weak boundaries, obsolete abstractions, and maintainability risks. Do not modify files.
disable-model-invocation: true
argument-hint: "[scope: diff, branch, files, or codebase]"
---

# Code Quality Review

Perform a strict but evidence-based maintainability review. Review the requested
scope only, do not modify the repository, and do not treat personal style
preferences as defects.

## Scope

Use the scope named by the user. Review scopes are:

1. Current diff.
2. Entire branch.
3. Specific files or directories.
4. Full codebase or a requested group of files.

If the user does not specify a scope, ask before reviewing. State the selected
scope at the beginning of the result. Use read-only Git and filesystem commands
as evidence; do not merge, rebase, cherry-pick, commit, reset, or otherwise
change repository state.

## Review workflow

1. Establish the scope, base revision, stack, local instructions, and available
   validation commands.
2. Read the relevant diff and surrounding code before forming conclusions.
3. Search for related callers, duplicated rules, tests, types, and boundaries.
4. Look for the structural cause behind multiple symptoms. Prefer a redesign
   that deletes concepts, branches, or layers over one that merely moves them.
5. Check documentation local to the project first. Consult official language,
   framework, or library documentation only when a finding depends on API
   behavior, lifecycle, concurrency, security, performance, or an established
   stack convention. Do not research to justify subjective preferences.
6. Run safe, read-only validation when available and report what was checked.
7. Produce the short review format below, prioritizing high-confidence findings.

## What to inspect

Flag structural regressions involving:

- duplicated logic, values, configuration, or action lists;
- hidden dependencies, global state, implicit call order, and undocumented conventions;
- callers coupled to internals or stable code coupled to volatile code;
- feature logic in shared or incorrect layers;
- special-case conditionals, flags, nullable modes, swallowed errors, retries,
  sleeps, and disabled tests that conceal missing design concepts;
- thin wrappers, pass-through helpers, speculative extension points, and dead code;
- unnecessary `any`, `unknown`, casts, optionality, or ad-hoc object shapes;
- repeated conditionals that suggest a missing model, policy, or dispatcher;
- avoidable sequential orchestration or non-atomic related updates;
- copy-pasted logic where a canonical helper or owner already exists;
- behavior changes without adequate tests or validation;
- public API, compatibility, migration, concurrency, error-handling, security,
  or performance risks when relevant to the requested scope.

## Obsolete-structure smells

Flag merge, patch, adapter, compatibility, normalization, translation, or
wrapper helpers when they appear to preserve removed behavior, obsolete data
shapes, legacy APIs, or historical implementation details.

Investigate whether the abstraction represents a real current domain boundary
or merely transports, reshapes, or recombines structures that should no longer
coexist. Treat it as a structural finding when it avoids updating the canonical
model and its callers, or keeps obsolete behavior alive without a current
consumer or requirement.

Do not assume every adapter or patch abstraction is wrong. Require evidence that
it has a legitimate current boundary, a clear owner, and more than one valid
reason to exist before accepting the indirection.

## File-size rule

Treat a file crossing 1,000 lines as a strong decomposition signal. If the
reviewed change pushes a file from below 1,000 lines to above it, request
decomposition by default. If there is an exceptional reason to keep it large,
ask the user whether it may remain that way and record the justification.

An already-large file that did not grow in the selected scope is a finding to
investigate, not an automatic blocker.

## Test discipline

Evaluate tests by the behavior they protect, not by their quantity.

Flag tests that assert the absence of internal implementation details, such as
the deletion of a function, helper, file, or symbol. Those checks do not prove
that the product works. Recommend type checking, build validation, static
search, or the public contract for that purpose.

Negative tests are valid when they verify observable rejected input, denied
access, expected errors, invalid states, or forbidden side effects. They are
not valid merely because they prove that an implementation detail no longer
exists, unless that absence is an explicit public contract.

## Finding standard

Do not write vague feedback such as “make this cleaner” or “extract a helper”.
Every finding must contain:

- a precise location;
- concrete evidence from the code or diff;
- the maintainability or correctness impact;
- a proportional recommendation;
- confidence: high, medium, or low;
- severity: blocker, high, medium, or low.

Call out a code-judo redesign only when it solves multiple related problems or
clearly reduces the concepts a reader must hold in mind. Do not block a change
for aesthetics, naming preference, or an abstraction that has a legitimate
current purpose.

## Avoid nitpicking

Do not hunt for minor issues just to make the review longer. Ignore cosmetic
formatting, naming preferences, trivial refactors, and personal style unless
they create a meaningful correctness, maintainability, consistency, or
architecture problem.

Prefer a small number of high-confidence findings over exhaustive low-value
comments. Stop when no meaningful issue remains.

## Verdict

Choose the verdict based on merge readiness. Assess the severity of each finding
and whether its impact requires a fix before merge. A high-severity finding can
be deferred when the evidence supports merging safely. Finding count alone
never determines the verdict.

- 🗿 **Solid (Approve)** — No meaningful findings within the reviewed scope.
- 🤨 **It works, allegedly (Approve with concerns)** — There are meaningful
  findings, and their fixes can be deferred.
- 💀 **It's cooked (Request changes)** — At least one confirmed finding needs
  a fix before merge. Cite the finding and explain the impact of deferring it.
- 😭 **Who approved this? (Needs investigation)** — Evidence needed to judge
  merge readiness is missing. Name the check that would settle the question
  and how its result could change the verdict.

Give a one-sentence justification for the verdict. List only confirmed findings
that require a fix before merge under Blockers.

## Output

Keep the report short and prioritize high-value findings:

```markdown
## Review Summary

- Scope:
- Verdict: [label and one-sentence justification]
- Blockers:
- Main risks:
- Validation:

## Findings

### [HIGH] Short, specific title

- Location: `path/to/file.ts:42`
- Evidence: concrete code or diff behavior.
- Impact: why this increases risk or maintenance cost.
- Recommendation: the smallest structural fix that addresses the cause.
- Confidence: high
```

Order findings by:

1. Structural regressions and behavior risks.
2. Missed simplifications that would remove substantial complexity.
3. Spaghetti branching and special-case growth.
4. Boundary, abstraction, and type-contract problems.
5. File-size and decomposition concerns.
6. Modularity and legibility concerns.

If no meaningful findings exist, say so explicitly and list the validation that
supports the verdict. Do not invent issues to make the review look thorough.
