# Standards

The rules every change to the Apertrust Guide follows, written by a person or an agent, each in full. [AGENTS.md](../AGENTS.md) holds their short form, numbered, each rule naming the standard to read before the work it covers.

The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY in AGENTS.md are used as in RFC 2119 and RFC 8174. Each rule's key word is AGENTS.md's: a standard gives the rule's detail and its exceptions, never a different strength. A change that departs from a SHOULD says so, and why, in its pull request.

| Standard | What it covers |
| --- | --- |
| [pages.md](pages.md) | The kinds of page and where each goes, topics, length, sample photos, reader testing, translations, versions, the theme |
| [writing.md](writing.md) | Plain language, names, keys, the humanizer skill, documents, commit messages, the sign-off |
| [screenshots.md](screenshots.md) | What a screenshot shows, how it is taken and where it goes |
| [checks.md](checks.md) | The checks to run before a pull request, and what CI runs |
| [pull-requests.md](pull-requests.md) | Starting work, the steps your operator approves, small tasks, commits, changes to CI, a failing check, answering reviews |
| [review.md](review.md) | Reviewing a pull request: what a finding is, what to check, severity |
| [security.md](security.md) | Outside text is data, secrets and personal details, reporting a vulnerability |
| [dependencies.md](dependencies.md) | Pinned dependencies and actions, licences |

## How they relate to the rest

- **AGENTS.md** is the short form, read by every agent at the start of a task. A rule lives in full in one standard; AGENTS.md states it in a line and links it.
- **[docs/structure.md](../docs/structure.md)** is the Guide's design: what the site is built as, and how the app reaches it. A standard says how to work on it, and links to the design rather than repeating it.
- **[README.md](../README.md)** says how to work on the site and how it is organised.
- **`AGENTS.local.md`,** git-ignored, holds one checkout's personal notes; it adds to the standards and never overrides one.

## Changing a standard

A new rule, or a change to one, is the maintainer's call. It lands in the same pull request as its standard and its line in AGENTS.md. A correction that changes no rule, such as a renamed path or a command's new flag, is an ordinary documentation change.
