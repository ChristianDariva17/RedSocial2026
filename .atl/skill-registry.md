# Skill Registry

**Delegator use only.** Any agent that launches sub-agents reads this registry to resolve compact rules, then injects them directly into sub-agent prompts. Sub-agents do NOT read this registry or individual SKILL.md files.

See `_shared/skill-resolver.md` for the full resolution protocol.

## User Skills

| Trigger | Skill | Path |
|---------|-------|------|
| When creating a GitHub issue, reporting a bug, or requesting a feature. | issue-creation | C:\Users\crist\.claude\skills\issue-creation\SKILL.md |
| When creating a pull request, opening a PR, or preparing changes for review. | branch-pr | C:\Users\crist\.claude\skills\branch-pr\SKILL.md |
| When user asks to create a new skill, add agent instructions, or document patterns for AI. | skill-creator | C:\Users\crist\.claude\skills\skill-creator\SKILL.md |
| When writing Go tests, using teatest, or adding test coverage. | go-testing | C:\Users\crist\.claude\skills\go-testing\SKILL.md |
| When user says "judgment day", "judgment-day", "review adversarial", "dual review", "doble review", "juzgar", "que lo juzguen". | judgment-day | C:\Users\crist\.claude\skills\judgment-day\SKILL.md |

## Compact Rules

Pre-digested rules per skill. Delegators copy matching blocks into sub-agent prompts as `## Project Standards (auto-resolved)`.

### issue-creation
- Always search for duplicates before opening a new issue.
- Use the repository issue templates; blank issues are not allowed.
- New issues start with `status:needs-review`; do not assume implementation is approved.
- PRs must wait until a maintainer adds `status:approved` to the linked issue.
- Questions belong in Discussions, not Issues.

### branch-pr
- Every PR must link exactly one approved issue using `Closes/Fixes/Resolves #N`.
- Branch names must match `type/description` using lowercase `a-z0-9._-`.
- Use conventional commits only; never add `Co-Authored-By` trailers.
- Add exactly one `type:*` PR label that matches the change intent.
- Ensure required validation checks pass before merge.

### skill-creator
- Create a skill only for reusable, non-trivial patterns or workflows.
- Put the skill in `skills/{skill-name}/SKILL.md` with optional `assets/` and `references/`.
- Frontmatter must include `name`, `description` with Trigger text, `license`, and metadata.
- Keep examples minimal and actionable; prefer references over duplicated docs.
- Register each new skill in the project instruction index such as `AGENTS.md`.

### go-testing
- Prefer table-driven tests for multiple cases and explicit error assertions.
- Test Bubbletea state changes directly through `Model.Update()` when possible.
- Use `teatest.NewTestModel()` for full interactive TUI flows.
- Use golden files for stable rendered output comparisons.
- For file or process behavior, isolate side effects with `t.TempDir()` and mocks/interfaces.

### judgment-day
- Resolve project standards from the skill registry before launching judges.
- Run two blind judges in parallel; neither judge should know about the other.
- Treat findings confirmed by both judges as highest confidence.
- Distinguish `WARNING (real)` from `WARNING (theoretical)` based on realistic user impact.
- After confirmed fixes, re-judge up to two iterations before escalating to the user.

## Project Conventions

| File | Path | Notes |
|------|------|-------|
| — | — | No project convention files detected in the project root. |

Read the convention files listed above for project-specific patterns and rules. All referenced paths have been extracted — no need to read index files to discover more.
