## tl;dr

facet is a desktop app in Rust (Tauri) to talk to **Claude, Codex, Gemini, Grok, Cursor and OpenCode in one window**, in place of the Claude desktop app. It never calls the model APIs: it runs each company's **official CLI** as a child process, so every agent uses the plan you already pay for. And it sends only what the conversation needs, so, with Claude, it spends far fewer tokens than the terminal. It's open source (MIT), with installers for Windows, Linux and macOS.

[site](https://facet.di0rio.dev) · [download](https://github.com/di0rio/facet/releases/latest) · [code](https://github.com/di0rio/facet)

## the problem

I use several agents a day, each in its own terminal or app, each on its own plan. switching from one to another meant switching windows, shortcuts and how I read the history.

and there was a second, quieter problem: in the terminal, every turn loads MCP, plugins and project files, even for a question that needs none of that. that eats the plan's limit.

## the constraint that decided the architecture

since February 2026, Anthropic's terms say the login of the Free/Pro/Max plans can only be used in Claude Code and Claude.ai. an app of your own **can't** take the plan's token and call the API directly.

so facet calls no API at all. it runs the official CLIs and only draws the interface:

| agent | how facet runs it |
| --- | --- |
| Claude | `claude -p` with `stream-json` (Claude Code itself, headless) |
| Codex | `codex-acp` |
| Gemini | `agy acp` |
| Grok | `grok agent stdio` |
| Cursor | `cursor-agent acp` |
| OpenCode | `opencode acp` |

the one using the plan is always the official tool, with the login the person made in it. facet never reads those tokens.

## how it works inside

- **Rust backend:** `tokio` for the child processes, the `agent-client-protocol` crate for ACP (JSON-RPC over stdin/stdout), `rusqlite` for history and `portable-pty` for the terminal;
- **React + TypeScript interface**, built by Vite. the project started in egui and moved to Tauri because egui couldn't do the glass, gradient and shadow effects I wanted;
- **auto-update** through GitHub Releases on all three systems.

## what it does

- **lean chat:** in Chat mode the agents run without MCP, plugins or project files;
- **Code mode:** the agent works in a folder (or in its own git worktree) and asks before using a tool, with a diff for edits;
- **up to 4 conversations side by side**, and the split comes back the same when the app reopens;
- **aware of Claude's cache:** switching models with a lot of cached context warns that the next message rewrites all of it; one click summarizes the conversation while the cache is still warm;
- **continue with another agent** when a plan hits its limit, carrying the folder and a short summary;
- **import conversations** from Claude Code and Codex, which pick up where they stopped.

## how much it saves

measured with the official CLIs, the same Claude, on the same project, with the same prompts:

| task | terminal | facet |
| --- | --- | --- |
| edit the project and test, 2 turns (Sonnet) | US$ 0.20 | **US$ 0.08** |
| refactor, add 4 commands with tests and review, 3 turns (Sonnet) | US$ 1.28 | **US$ 0.74** |
| fixed context on every turn, Chat mode (Opus) | ~61,500 tokens | **~1,900 tokens** |

the values are in API prices, which is how the plan's limit is counted. the method and the other agents' numbers are in the repo's `docs/COMPARATIVO.md`.

## decisions

**official CLI, never the API.** it's the only way to use each plan without breaking terms of service, and as a bonus every agent keeps its own tools and MCP.

**what weighs on every turn stays out by default.** in Claude's lean Code mode, plugins and hooks are off, MCP only comes in if you tick it and skills come in when you call them. the rest stays.

**work with the cache instead of fighting it.** after 1h idle the cache expires and rewriting a big conversation costs double, so facet restarts from the conversation's text instead of rewriting all of it.

## what I learned

- **a terms-of-service constraint is an architecture requirement too.** it decided the design early in the project;
- **measure before claiming savings.** the numbers above come from running both side by side, not from an estimate;
- **switching stacks early is cheap.** leaving egui for Tauri cost little because it happened at the start.

## status

v0.26.0, with installers for Windows (NSIS/MSI), Linux (AppImage, `.deb`, `.rpm`) and macOS (`.dmg`). the macOS build isn't notarized, so Gatekeeper asks once on first launch. CI runs `cargo fmt`, `clippy` and the tests on every PR.
