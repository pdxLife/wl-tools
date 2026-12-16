# Project conventions

- **Always open a pull request.** After committing on a branch other than `main`, push the branch
  and open a pull request against `main` (or update the open one) without asking first. Never
  commit or push directly to `main`, and merge a pull request only when asked to.
- **Delete branches that are no longer needed.** Once a pull request is merged or closed, delete
  its branch on GitHub and locally without asking, and remove any leftover worktree records for it.
  Before deleting a branch whose commits aren't in `main`, check that its content already is (for
  example, it was squash-merged); otherwise ask first.
- **Keep the userscript's links working.** The picks page's link parameters `g`, `s`, `p`,
  `settings` and `got`, the map page's `m`, `gid`, `g`, `s`, `na`, `wa`, `p`, `w` and `pk`, and both
  pages' addresses are used by the War.app userscript (README, "Links from the userscript" under
  each page). Don't rename or drop them; if one has to change, say so, since the userscript then
  needs a release too.
- **Stop previews after a merge.** Once a pull request is merged, stop any preview servers started
  to check it.
