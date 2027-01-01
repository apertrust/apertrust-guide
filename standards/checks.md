# Checks

What to run before a pull request, and what CI runs.

## Before a pull request

You SHOULD run the checks for what you changed, and MUST say in the pull request what ran and what did not; a check that did not run is never reported as passed.

| Command | Run it for | What it does |
| --- | --- | --- |
| `npm ci` | a fresh checkout, or new dependencies | installs the pinned dependencies |
| `npm run topics` | a page | fails on a topic two pages claim, or on one that is another page's path |
| `npm run build` | any change to the site | builds the development version into `dist/` |
| `npm run heading-ids` | a page, after the build | fails on a malformed or repeated heading id, or a translation lacking a fixed id |
| `npm run dev` | a change you need to see | serves the development version to read in a browser |
| `tools/build-site.sh` | a change to how versions are built | builds every version into `site-build/`, with the release branches fetched |
| `tools/screenshots.sh APP` | a change to the app's look | renders [screenshots](screenshots.md#how-it-is-taken) |

**Every Help topic has a page.** CI checks this against the app's nightly. With an Apertrust at hand, the same check runs locally, the list kept outside the repository:

```sh
apertrust --list-help-topics > ../app-topics.txt
npm run topics -- --check ../app-topics.txt
```

A change to what a page says also has its [reader test](pages.md#readers-test-the-pages), which no agent can run.

## CI

- **`check.yml`,** on every pull request: `npm ci`, `npm run topics`, the check that every Help topic the app's Linux nightly lists has a page, `npm run build` and `npm run heading-ids`.
- **`deploy.yml`,** on every push to `main` or a `release-X.Y` branch, or run by hand: builds every version with `tools/build-site.sh` and publishes the site.
- **Reviews:** CodeRabbit and Codex review pull requests, and their comments are [answered before merging](pull-requests.md#answering-coderabbit-and-codex). SonarQube Cloud analyses each pull request.
- **Sign-offs** have no workflow; the reviewer [checks them](writing.md#commit-messages-and-pull-requests).
