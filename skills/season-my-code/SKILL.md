---
name: season-my-code
description: Diagnose and safely refactor diffs, branches, files, or codebases by removing structural complexity, duplicated logic, spaghetti branching, weak boundaries, and obsolete abstractions. Use when the user wants code quality problems fixed, a codebase untangled, or a structural refactor executed. Preserve behavior and validate every change.
disable-model-invocation: true
argument-hint: "[scope: diff, branch, files, or codebase]"
---

# Season My Code

Diagnose the requested scope as a rigorous code-quality review, redesign the
implementation from first principles, execute the approved refactor, and verify
that behavior is preserved. Treat maintainability as a design problem, not a
collection of cosmetic cleanups.

## Scope

Use the scope named by the user:

1. Current diff.
2. Entire branch.
3. Specific files or directories.
4. Full codebase or a requested group of files.

If no scope is given, ask before making changes. State the scope and the base
revision before starting. Never silently expand from a diff to the whole
codebase.

## Workflow

### 1. Establish a safe baseline

- Read local instructions, project documentation, and relevant stack conventions.
- Inspect `git status`, the current diff, recent history, and available tests,
  lint, typecheck, and build commands.
- Identify work outside the requested scope, including edits in files the
  refactor will touch, and leave it intact.
- Record the initial validation state and distinguish pre-existing failures from
  failures introduced by this work.
- When practical, record a baseline for relevant metrics such as test, lint,
  typecheck, and build duration, changed-file count, added and removed lines,
  and bundle size when the change can affect it.

### 2. Diagnose before editing

Do not change files during diagnosis. Review the selected scope for:

- hidden links: pieces that must change together but are separated or implicit;
- needless links: callers tied to internals, unstable dependencies, or shallow APIs;
- surplus: wrappers, speculative extension points, dead code, and duplicate paths;
- special cases: one-off branches, flags, swallowed errors, retries, sleeps, and
  disabled tests that reveal a missing design concept;
- duplicated logic, scattered configuration, repeated action lists, and copied
  business rules;
- misplaced responsibilities, weak type boundaries, oversized modules, and
  avoidable sequential or partial updates;
- merge, patch, adapter, compatibility, normalization, translation, or wrapper
  helpers that preserve obsolete behavior or data shapes instead of representing
  a real current boundary.

Do not hunt for cosmetic issues or invent work. Prefer a small number of
high-confidence structural problems over exhaustive low-value cleanup.

### 3. Redesign from first principles

Create a short decision log. Group related problems under the smallest redesign
that solves them together. Prefer deleting concepts, branches, layers, and
compatibility paths over moving the same complexity into new helpers.

Before editing, present the proposed changes when the work is broad, risky, or
crosses module boundaries. Include:

- problems and evidence;
- the redesign and why it solves multiple problems;
- files and responsibilities that will move;
- behavior and compatibility risks;
- validation commands;
- any decision that requires user approval.

Ask for approval before a broad refactor. Small, local, low-risk corrections may
proceed when the user explicitly requested implementation and the behavior is
clear.

Include comment cleanup as part of the refactor. Do not ask for permission to
remove comments that merely restate the implementation.

### 4. Execute the approved design

- Make focused changes in coherent steps.
- Rewrite, replace, or remove code as needed within the requested scope,
  including code introduced by the current diff.
- Keep each concept in its canonical owner.
- Update the current model and its callers instead of preserving obsolete shapes
  through adapters, merge helpers, patch layers, or compatibility wrappers.
- Reuse existing canonical utilities when they are appropriate.
- Keep behavior stable unless the user explicitly requested behavior changes.
- Do not remove tests unless the user explicitly authorizes it.
- Remove comments that merely restate the implementation or explain behavior
  already clear from the code.
- Keep comments that record external constraints, non-obvious design rationale,
  required workarounds, or context the code cannot express. Remove workaround
  comments when the redesign eliminates the underlying workaround.
- Do not add tests that assert the absence of internal functions, helpers, files,
  or symbols. Test observable behavior instead.
- Treat negative tests as useful when they cover rejected input, denied access,
  expected errors, invalid states, or forbidden side effects.

Treat a file crossing 1,000 lines as a strong decomposition signal. If the
refactor would leave a file above that threshold for an exceptional reason, ask
the user whether it may remain large and record the justification.

Do not modify Git history or perform merge, rebase, cherry-pick, commit, reset,
force-push, or unrelated repository operations as part of the refactor.

### 5. Validate and review the result

After each coherent step, run the narrowest relevant validation. At the end:

- run available tests, lint, typecheck, and build commands;
- compare behavior against the initial baseline;
- inspect the final diff for accidental scope expansion;
- check imports, ownership boundaries, special cases, and obsolete helpers;
- verify that the refactor reduced complexity rather than relocating it;
- report pre-existing and newly introduced failures separately.

If validation fails, investigate and fix the cause when it is within scope. Do
not hide failures or claim success without evidence.

### 6. Make one skeptical final pass

After validation, briefly assume that the implementation may still contain a
meaningful structural problem. Ask:

- Did the refactor remove complexity or merely move it?
- Does every new abstraction have a clear owner and current purpose?
- Did any helper preserve obsolete structure or spread a boundary problem?
- Is the code in the correct module and consistent with the stack's documented
  behavior and invariants?
- Can a high-impact simplification still be made without broadening scope?

Make another change only when there is a concrete, high-confidence improvement.
Validate it again. Do not keep looping over cosmetic preferences or minor
possible improvements.

## Completion criteria

Finish only when:

- the approved structural problems are addressed;
- typical changes have a clearer canonical home;
- unnecessary special cases and obsolete compatibility paths are gone;
- no out-of-scope edits were altered, including in files touched by the refactor;
- validation results are known and reported;
- intended behavior is preserved, apart from explicitly requested changes.

If the work is too broad, blocked by missing information, or would require a
new user decision, stop at a safe boundary and explain exactly what is needed.

## Final report

Keep the handoff concise:

```markdown
## Refactor Summary

- Scope:
- Changes:
- Validation:
- Remaining risks:
- Files changed:
```

State clearly whether the work is complete, partially complete, or blocked.

When metrics were captured, include a concise comparison:

```markdown
## Before / After

| Metric | Before | After | Change |
|---|---:|---:|---:|
| Files changed | — | — | — |
| Lines added | — | — | — |
| Lines removed | — | — | — |
| Tests | — | — | — |
| Lint | — | — | — |
| Typecheck | — | — | — |
| Build | — | — | — |
| Bundle | — | — | — |
```

Measure only metrics relevant to the change. Do not claim a meaningful
performance improvement from small noisy differences. Report test, lint, build,
and runtime measurements separately, and report bundle size only when generated
output can be affected.
