# Publish gg-skill on GitHub

The project can be uploaded as its own repository. Do not upload the parent
workspace or the separately cloned ECC repository.

1. Create an empty GitHub repository named `gg-skill` under your account. Choose public
   or private intentionally. Do not initialize it with another README or license.
2. Open a terminal in this project's directory. If it is not already a Git
   repository, run `git init -b main`.
3. Review `git status`, then stage and commit the project if it has no commit yet:

   ```powershell
   git add .
   git commit -m "feat: add gg-skill workflow toolkit"
   ```

4. Set the remote using your real username (replace `YOUR_USERNAME`):

   ```powershell
   git remote add origin https://github.com/YOUR_USERNAME/gg-skill.git
   git push -u origin HEAD
   ```

If a remote already exists, inspect `git remote -v` before changing it. After
pushing, check the Actions tab for all six CI jobs and enable private vulnerability
reporting in repository settings if desired. Choose a repository description such
as “Engineering workflows for Codex, Antigravity, and Claude Code.”

For users installing through Codex's native marketplace, the source can then be
`YOUR_USERNAME/gg-skill` instead of a local checkout path. Test that remote installation
before recommending it to other people.
