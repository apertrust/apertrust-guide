# Dependencies and licences

What the site is built from, how it is pinned and under which licences.

## Pinning

- **Dependencies are pinned to exact versions** in `package.json`, and `package-lock.json` is committed. A dependency from git, as `apertrust-org` is, is pinned to a commit.
- **`@astrojs/markdown-satteri` follows Astro:** it stays at the version Astro pins, so updating Astro updates it too.
- **Every action is pinned by its commit SHA,** with the version in a comment.

## Licences

- **The Guide is under the GNU General Public License, version 3** ([LICENSE](../LICENSE)).
- **Every dependency, font and image the site ships** has a licence compatible with it. The fonts are under the SIL Open Font License 1.1.
