## tl;dr

milon is a test runner for projects that use **Vitest**, with a Rust engine and an interface that lives in your editor's terminal. It uses the `vi`, `expect` and snapshots of the Vitest already in the project, so your tests and config stay as they are. On most of the projects I measured, it ran 2 to 3 times faster than `vitest run`. It's open source (MIT) and installs from npm.

[npm](https://www.npmjs.com/package/milon-cli) · [code](https://github.com/di0rio/milon)

## how you use it

in a project with Vitest, with nothing to install:

```sh
npx milon-cli
```

it opens in the terminal panel of Cursor, VS Code or Zed, takes up a few lines and reruns whatever was affected when you save. what broke goes to the top of the list, and Enter opens the failure with the diff and the line of code. to filter, just type.

those editors already use a lot of shortcuts, so milon sticks to plain keys: letters, `/`, arrows, Enter, Esc and Tab. the only combination is Ctrl-C.

in CI it runs once and prints plain text.

## how it works inside

- **Rust** finds the test files, compiles TypeScript and JSX, follows the imports, caches everything and decides what runs where;
- **Node.js** only executes the compiled code, in processes that stay open from one run to the next;
- **each test file** has its own modules and globals, so nothing leaks from one to another. if a test hangs, its process goes down and the interface stays up.

`.vue`, `.svelte` and the project's own plugins are compiled by the project's Vite, in a separate process.

## how much it saves

| project | milon | `vitest run` |
| --- | --- | --- |
| 36 files, Node, mocks | **1.15 s** | 3.53 s |
| 11 files, jsdom + React | **1.01 s** | 2.66 s |
| 35 files, Node | **0.66 s** | 1.54 s |
| 28 files, jsdom + React | **2.68 s** | 5.70 s |
| 6 files, Node | **0.16 s** | 0.49 s |
| 49 files, jsdom + React | **5.73 s** | 6.95 s |

these are medians of 2 to 5 alternating runs, with a warm cache, on a 16-thread computer. the first run in a project is slower, because it's still compiling the packages. in the last row the gain is small because a single file takes 4.7 s on its own.

I also compared the results: across 2,267 tests from 10 real packages, both gave the same outcome.

## decisions

**Vitest is still the project's own.** the first version was only an interface on top of it. the Rust engine came later, and `vi`, `expect` and snapshots still come from the installed Vitest.

**what the engine doesn't cover goes back to Vitest.** browser mode, type tests, benchmarks and some configs run on Vitest's own engine, and milon says why.

**green only when it passes.** the brand's lime shows up only on a passing test, and red only on a failing one. the color always comes with a symbol next to it, so you don't depend on it.

**the package is called `milon-cli`.** npm refused `milon` for being too similar to other names. the command is still `milon`.

## the name

Milo of Croton was a wrestler in ancient Greece. they say he carried a calf every day until it grew into a bull. the logo is that bull on a discus, and the horns, legs and head form an M.

## status

v0.2.0 on npm, for Linux, macOS and Windows. it needs Node.js 22.12 and Vitest 3 or newer, and the Rust engine kicks in from Vitest 4.1. Vitest reporters don't run in it. it's a personal project, not affiliated with the Vitest team.
