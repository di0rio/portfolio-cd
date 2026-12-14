## tl;dr

Bruinar is a pull request reviewer, the brown bear. It's a GitHub App that runs **Claude Code in the repository's own GitHub Actions**, on the **Claude plan of whoever owns the repo**: no server and no API key. It reads the code around the change, not just the diff, and comments on the PR like a teammate. The rule that defines the project: **every suspicion needs a concrete case** (this input, this wrong result). One without a case is dropped before it reaches the PR.

[site](https://bruinar.di0rio.dev) · [install the App](https://github.com/apps/bruinar/installations/new) · [landing code](https://github.com/di0rio/bruinar-landing)

## the problem

an automated reviewer that comments too much (style suggestions, "consider", vague worries) ends up ignored, and then the comment that matters slips by with the rest.

and I didn't want another paid service or a server to maintain. I already pay for the Claude plan.

## how it works

```text
PR opened, `bruinar` label or `@bruinar` comment
              │
              ▼
repo's GitHub Actions ─► Claude Code (on the owner's plan)
              │
              ▼
     `bruinar.md` method: understand → look for → check
              │
              ▼
inline comments + summary with a verdict (as the bear, via the App)
```

- **when it runs:** when the PR is opened, reopened or leaves draft, when someone adds the `bruinar` label, or when someone with write access comments `@bruinar`. it doesn't run on every push, because each review spends the plan's limit;
- **who pays:** the workflow uses `CLAUDE_CODE_OAUTH_TOKEN` (made with `claude setup-token`). `ANTHROPIC_API_KEY` is left out on purpose: if it exists, Claude Code prefers it and bills the API;
- **the App is optional:** it only gives the comments the bear's name and avatar. without it the review runs the same, posted as `github-actions`.

## the method

`bruinar.md` lives in the reviewed repository, so each team can tune it. it says to review like the senior developer who gets paged when it breaks, in this order: correct, safe, holds under load, tested, fast, lean.

1. **understand:** read the description, the diff and the code around it, including every caller of a changed function;
2. **look for:** bugs, risk (security, data loss), scale, missing tests and code that didn't need to exist;
3. **check:** every finding needs a concrete case, and the lines are re-read to confirm it. no case, no finding. no style taste and no "consider";
4. **post:** one inline comment per finding (with problem and fix) and a summary with a verdict, `Ship.` or "fix 1 and 3 first".

## the landing page

the site is Next.js 16, Tailwind 4 and Motion, with Lenis for smooth scrolling (off when motion is reduced), in English and Portuguese, with no tracking. the highlight is a review demo: a PR with inline comments, a summary and the checklist. the PR, the code and the times in the demo are made up, and the page says so.

## decisions

**run in the installer's Actions.** with no server, keeping Bruinar running costs nothing, and there's no server of mine in the code's path.

**plan, never the API.** the review comes out of the limit the person already pays for. that's also why it doesn't run on every push.

**fork PRs aren't reviewed.** forks don't get the repository's secrets, so running there would only fail. the same goes for Dependabot and Renovate PRs.

## what I learned

- **fewer comments are worth more.** requiring a concrete case cut most of the noise, and what's left gets read;
- **the method is text, not code.** tuning the reviewer means editing a markdown file in the repo, with no deploy.

## status

the App is published on GitHub and the workflow already reviews facet's PRs. the landing page has no license yet, and the project isn't affiliated with Anthropic or GitHub.
