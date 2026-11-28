# Documentation structure

Three levels (project, feature, task) with the same numbered files, so an agent always knows where to look.

```
docs/
  README.md                  ← this file
  project/
    00-artifacts/ 01–07
    technology.md            ← current stack
    deployment.md            ← environments, CI/CD, releases
    features.md              ← list of features
  features/
    F03-search/
      00-artifacts/ 01–07
      tasks.md               ← list of this feature's tasks
      tasks/
        T012-search-index/
          00-artifacts/ 01–08
```

| File | Holds |
|---|---|
| `00-artifacts/` | Reference material: specs, images, exports. Created when the first one arrives. |
| `01-description.md` | Purpose, up to 5 acceptance criteria, out of scope. Tasks also: state, what they deliver, blockers. |
| `02-definitions.md` | Terms new at this level. |
| `03-diagrams.md` | Relations and flows between terms, in Mermaid only. |
| `04-requirements.md` | Detailed, testable requirements grouped under the acceptance criteria, plus non-functional requirements (performance, security, availability). |
| `05-plan.md` | Delivery order: features (project), tasks (feature), steps (task). |
| `06-testing.md` | How the level is verified: end-to-end (project), integration (feature), unit (task). |
| `07-decisions.md` | Open questions and decisions taken. |
| `08-worklog.md` | Session handoff notes. Tasks only. |
| `technology.md` | Project only. The current stack and versions; each choice links to its decision. |
| `deployment.md` | Project only. Environments, hosting, CI/CD, releases, rollback, where configuration lives. |

## Conventions

- **IDs**: features `F01`, tasks `T001` (unique across the project), criteria `AC1`–`AC5`, requirements `R2.1` (under `AC2`), non-functional requirements `NFR1`, tests `TS1`, questions `Q1`, decisions `D1`. Folders are `F03-search`, `T012-search-index`. Never reuse or renumber an ID.
- **Dates**: `YYYY-MM-DD` on every term, requirement, test, plan step, question, and decision.
- **States**: `not started`, `in progress`, `completed`. Requirements and tasks are set by hand; a task is completed only when all its requirements are. A feature's state follows its tasks. Tests are `not written`, `passing`, or `failing`.
- **One place per fact**: link to the level above instead of repeating it. A task names the feature requirements it delivers (`Delivers: F03 R2.1`); its own `04` only adds detail.
- A task belongs to one feature and relies only on the levels above it, never on another task's docs.
- `technology.md` and `deployment.md` describe the current state; the reasons live as decisions in the project's `07`.
- Non-functional requirements have measurable targets ("search responds in under 200 ms"). The project sets project-wide ones; a feature or task adds only its own.
- Every acceptance criterion and requirement is covered by at least one test in `06` at the same level.
- Never write secret values in the docs; name where they are stored.
- Record a decision only when it is hard to reverse, would surprise a later reader, or came from a real trade-off.
- Name components and modules; no file paths, line numbers, or code except interface or schema shapes.
- Unknowns become open questions in `07`, never guesses.
