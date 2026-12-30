# Project conventions

- **Ask until certain.** Before planning or building, ask about everything that is unclear and would
  change the result, and keep asking until nothing is. Look up what the code or docs can answer
  instead of asking.
- **Always open a pull request.** After committing on a branch other than `main`, push the branch
  and open a pull request against `main` (or update the open one) without asking first. Never
  commit or push directly to `main`, and merge a pull request only when asked to.
- **Delete branches that are no longer needed.** Once a pull request is merged or closed, delete
  its branch on GitHub and locally without asking, and remove any leftover worktree records for it.
  Before deleting a branch whose commits aren't in `main`, check that its content already is (for
  example, it was squash-merged); otherwise ask first.
- **Keep the userscript's links working.** The picks page's link parameters `g`, `s`, `p`,
  `settings` and `got`, and its address, are used by the War.app userscript (README, "Links from
  the userscript"), and so are the planner page's (README, "Planner") and the format of the map
  maker's details file (README, "Map maker"). Don't rename or drop them; if one has to change, say
  so, since the userscript then needs a release too. Keep `map/`, which forwards the planner's old
  address: older userscripts and shared links still open it.
- **Stop previews after a merge.** Once a pull request is merged, stop any preview servers started
  to check it.
