# Review

For anyone reviewing a pull request here, Codex and CodeRabbit included. Review against AGENTS.md's rules and the standards they link; flag what breaks them, with the file and line.

## What a finding is

What [the fix bar](pull-requests.md#what-a-review-comments-fix-must-meet) would fix, and a break of the rules:

- something a reader hits in ordinary use, such as a wrong step, a wrong key or a broken link, with the steps that hit it;
- a security hole with a real way in;
- a page, document or comment that says what the app or the code does not, or names a thing that has moved or been renamed;
- a change beyond the pull request's scope, or one that breaks a rule a standard states, as **What to check** lists.

Leave out cases no person produces: two runs of a script at once, a value no page uses, an unusual file system. Where a fix would need a new code path, feature or page, say so in one line as a follow-up, not as a finding.

## What to check

- **Scope.** The pull request does what was asked and no more: one page or one change to the site.
- **Pages** ([pages.md](pages.md)). The page is short and in its kind's folder. A how-to is named by what a person wants, and its steps use the sample photos.
- **Topics.** No released topic is renamed or dropped, and only English pages claim topics.
- **Translations** keep the English paths and fixed heading ids.
- **Wording** ([writing.md](writing.md)): plain language, the app's names, keys in `<kbd>`, no commercial raw editor named.
- **Screenshots** ([screenshots.md](screenshots.md)), as written, with no personal details.
- **Docs follow the change.** Every place in README, `docs/`, `standards/`, AGENTS.md and comments that names what the pull request changes, moves or renames says what is now true.
- **Commits.** Each builds on its own and is [signed off](writing.md#commit-messages-and-pull-requests); no commit only fixes review.

## Stacked pull requests

A pull request whose description starts "**Stacked on #N**" holds the commits of the ones below it. Review its own commits, those after its base's head; a finding in a lower one belongs to that pull request's review.

## Severity

- **P0 or P1** for what a reader hits or a security hole;
- **P2** for a broken rule or a wrong document;
- **P3** for the rest that still meets the bar.
