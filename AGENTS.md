# AGENTS.md — agent-board

The board for the agent's work, in Elixir. Read this before changing code.

## Required contracts

- Before opening any source file for a change or a review, select one Elixir
  Agent Kit workflow through [.elixir-agent-kit/START.md](.elixir-agent-kit/START.md)
  (after `mix deps.get`) and name it, or NONE for a bounded, fully specified
  edit. Investigate the way the workflow says.
- Then read and follow the relevant sections of the
  [maintainer contract](docs/maintainer-contract.md): data ownership, real-time
  updates, AI calls, network failures and sync isolation are binding. The
  contract says what this board must do; the workflow says how to inspect,
  decide and prove it.
- Follow [CONTRIBUTING.md](CONTRIBUTING.md) for branches, commits and PRs.
- Follow [PIPELINES.md](PIPELINES.md) for required checks and command effects.
  Its [CI-unavailable procedure](PIPELINES.md#if-ci-cannot-run-no-token-billing-or-runner)
  is binding when GitHub Actions cannot run.
- Use the [local configuration instructions](docs/operations.md#local-secrets) when
  running the app or a worktree; never commit local secrets. The suite refuses
  a key in any file git tracks or would add (`test/secret_scan_test.exs`).
- Interface motion follows [docs/ui-motion.md](docs/ui-motion.md) and the kit's
  `motion-design` workflow: motion explains a state change, never gates an
  action and never replays on a broadcast.

## Dependency audit warnings

`mix gate` runs `mix hex.audit` in separate processes. Read the output even when
the gate passes. A warning alone does not block unrelated work. Run the
original Mix command directly for a strict result. If the audit could not
complete, report it as incomplete and retry when possible.

Agents may patch existing dependencies within the current constraints in a
focused change. Review the lockfile diff and rerun the audit and affected
checks. Otherwise report the package, locked version, risk and recommended
fix (or lack of one) in the PR or handoff. Flag urgent findings promptly.

## Working alongside another agent

Two agents write to `main` here. **Never `git add -A`** -- it sweeps the other
agent's files into your PR. Add the files you touched, by name. Fetch before
you branch and before you merge. The full protocol is
[`docs/agent/collaboration.md`](docs/agent/collaboration.md).

**Never update or restart the board's service checkout.** The live board runs
from its own checkout (the plist's `WorkingDirectory`); a `git pull` or a
`launchctl kickstart` there restarts the owner's board and interrupts agents
mid-ticket. Updating is the owner's button in **Configurações → Sistema**;
nothing in the app pulls `main` on a timer.

## The agent

The agent is a separate process (DeepSeek Harness + `dsh-superagent`) that
watches GitHub; this board only mirrors it. It is documented in
[`docs/agent/how-it-works.md`](docs/agent/how-it-works.md), set up per
[`docs/agent/setup.md`](docs/agent/setup.md), and driven from
`scripts/agent/`:

| Script | Answers |
|---|---|
| `status.sh` | is it configured, alive and idle? |
| `tickets.sh [n]` | what did the last tickets report? |
| `counts.sh` | how much has it done, by table? |
| `logs.sh` | what is it printing right now? |
| `panel.sh [profile]` | open its dsh panel signed in (the plain address answers "authentication required" to a new browser; the board's button in Configurações → Projetos does the same for a local browser) |
| `prompts.sh get\|diff\|put` | what do its three prompt sections say, and does the local export match the active revision? (maintainer's tool: applying the policy to an agent is a button in Configurações → Projetos) |
| `cleanup.sh [--apply]` | what did ended tickets leave behind (worktrees, orphan PRs), and remove it? (maintainer's tool: the board keeps each project's folders for a number of days and has the button in Configurações → Projetos) |
| `keepalive.sh` | is it down without a stop on purpose? start it (launchd runs this, `ops/com.dsh.superagent.plist`) |

## Shared practices

- The kit's entry is the managed block below; workflow bodies live in the
  dependency, never in copied project files.
- Reusable improvements belong upstream in the kit; application-specific rules
  stay in this repository. Follow [practice ownership](docs/agent/practices.md).
- Do not recreate `capabilities/skills` or manually edit generated kit files.

<!-- elixir-agent-kit:start -->
## Elixir Agent Kit

Before opening any source file for a change or a review, select one workflow from
[.elixir-agent-kit/START.md](.elixir-agent-kit/START.md) and name it, or NONE for a bounded,
fully specified edit; then read the workflow with its shared contract alongside this project's
own contracts, and investigate the way the workflow says. This project's rules keep precedence.
If the files are missing, run `mix deps.get`; if you cannot read them, report that instead of
claiming the practices were applied.
<!-- elixir-agent-kit:end -->
