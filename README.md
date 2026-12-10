# naandev-labs

Small, practical agent skills for the engineering work I do every day.

This repository is a growing collection of focused instructions and tools for recurring tasks. Each skill is meant to be easy to understand, adapt to a project, and improve through real use.

## Skills

| Skill | Use it for |
| --- | --- |
| [`i18ninja`](skills/i18ninja/SKILL.md) | Implementing or auditing application internationalization. |
| [`roast-my-code`](skills/roast-my-code/SKILL.md) | Rigorous, evidence-based code quality reviews without modifying files. |
| [`unroast-my-code`](skills/unroast-my-code/SKILL.md) | Planning, executing, and validating structural codebase refactors. |

### i18ninja

`i18ninja` helps an agent internationalize an application using the project's framework and conventions. It guides the agent to keep locale files flat, use semantic keys, reuse translations, cover every user-visible string, format locale-specific values, and report missing translations during development.

The skill also includes a Node checker for hardcoded UI text, missing keys, incomplete locale catalogs, and nested translation data.

### roast-my-code

`roast-my-code` performs a strict review of a diff, branch, selected files, or codebase. It focuses on structural regressions, spaghetti logic, weak boundaries, obsolete abstractions, maintainability risks, and missed simplifications. It reports evidence-based findings without modifying files.

### unroast-my-code

`unroast-my-code` is the execution counterpart to `roast-my-code`. It diagnoses the requested scope, proposes a structural redesign, applies approved refactors in validated steps, removes redundant comments, preserves behavior, and reports before/after validation metrics.

## Install a skill

Copy a skill directory into the project's `.agents/skills` directory. Run one of these commands from your project root, replacing the source path with where you cloned this repository.

**PowerShell**

```powershell
New-Item -ItemType Directory -Force .agents/skills | Out-Null
Copy-Item -Recurse "<path-to-naandev-labs>\skills\i18ninja" ".agents\skills\"
```

**macOS, Linux, or WSL**

```sh
mkdir -p .agents/skills
cp -R /path/to/naandev-labs/skills/i18ninja .agents/skills/
```

Start a task by asking your coding agent to implement or audit internationalization. The skill's description helps the agent select it when the request matches.

## Check translations

Run the checker directly with Node. It accepts project paths so it can inspect a skill installation or a checkout of this repository.

```sh
node <path-to-i18ninja>/scripts/check-i18n.mjs --root=<project-root> --src=<source-directory> --locales=<locale-directory> --source-locale=<base-locale>
```

The checker scans JavaScript and TypeScript with JSX, plus HTML, Vue templates, and Svelte markup. TypeScript must be available in the target project to parse JavaScript and TypeScript files. The checker reports hardcoded JSX or template strings, selected hardcoded attributes, visible strings in mapped arrays and objects, translation keys missing from the source catalog, locale keys missing from other catalogs, and non-flat catalog values.

Other UI formats and text assembled dynamically from APIs need a manual audit. The checker provides a focused static review of source files.

## Playground

[`playground/i18ninja-demo`](playground/i18ninja-demo) is a deliberately imperfect café app for trying the skill against realistic translation issues. Its incomplete and inconsistent localization data is intentional.

[`playground/roast-demo`](playground/roast-demo) is a deliberately messy TypeScript operations dashboard for testing [`roast-my-code`](skills/roast-my-code/SKILL.md) and [`unroast-my-code`](skills/unroast-my-code/SKILL.md). It contains realistic cross-module maintainability problems, weak tests, obsolete helpers, duplicated domain rules, and staged validation commands.

### Try a skill through a test PR

To test any skill in this repository, ask your coding agent to open a test PR while explicitly naming the skill and the demo it should use. Keep the request scoped to that demo so the experiment does not affect the rest of the repository.

```text
Use $skill-name to create a test PR for this repository, working only on playground/demo-name.
Do not modify files outside that demo.
```


## Design approach

- Keep each skill focused on a repeatable job.
- Match the project's stack and conventions where they support the goal.
- Make checks and expected outcomes visible to the agent.
- Improve skills from real project work and review.
