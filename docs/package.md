# GitHub npm package

[`@geevarghesekthomas84-sys/gg-skill` v0.7.0](https://github.com/geevarghesekthomas84-sys/gg-skill/pkgs/npm/gg-skill)
is published on GitHub Packages and is public. The v0.6.0 GitHub release is a
separate source release.

## What is packaged

The archive contains the `gg-skill` command, installer code, catalog, templates,
README, license, and all 1,040 skills. It excludes tests, evaluation fixtures,
workflows, and local temporary files. `npm pack --dry-run --json` reported 1,049
files and an approximately 108 KB compressed archive on Windows. An offline install of the
archive passed `gg-skill list`, a core installation for all three hosts, and
`gg-skill doctor` in a disposable project.

## Publish from GitHub Actions

The manual [Publish GitHub Package](../.github/workflows/publish-package.yml)
workflow runs on `main` only. It validates the catalog and tests, then publishes
with the repository's `GITHUB_TOKEN` and `packages: write` permission. Run it
once for each package version after reviewing the commit and CI. npm versions
cannot be republished with different contents.

GitHub's npm registry requires a scoped package name. The `repository` field
links this package to the public source repository. The v0.7.0 publish workflow
passed, and the package settings show public visibility. The package page is
linked above.

## Install

GitHub Packages requires authentication even for public npm packages. Log in
with a GitHub personal access token (classic) that has `read:packages`, following
[GitHub's npm registry guide](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry):

```sh
npm login --scope=@geevarghesekthomas84-sys --registry=https://npm.pkg.github.com --auth-type=legacy
npm install --global @geevarghesekthomas84-sys/gg-skill --registry=https://npm.pkg.github.com
gg-skill list
gg-skill install --target /absolute/path/to/project --host all --profile core
```

Use a normal project path on Windows, such as `C:\projects\my-app`. Do not put
tokens in repository files or command history.
