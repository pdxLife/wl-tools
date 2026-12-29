# Roadmap

Planned work on the map planner's expansion tools and the map maker, in the order it should land. Tick items off here when they land.

## 1. Deployment advice

Done: the expansion planner follows where armies stand.

- [x] Each take attacks from a bordering territory you held as the turn started; territories taken
      that turn can't attack until the next one.
- [x] One army stays behind: an attack uses at most all but one of a territory's armies.
- [x] Armies already on the attacking territory count first (start armies, survivors of earlier
      takes), and the rest is deployed there; leftover income from an earlier turn can be deployed
      ahead for a later take.
- [x] A turn is short when its income can't cover the takes from territories next to them; armies
      stuck elsewhere don't hide that.
- [x] Still no luck and straight rounding. Local deployments and multi-attack aren't modelled, and
      the page says so.

## 2. Opponent plan and comparison

Done: plan the opponent's expansion and compare it with yours.

- [x] A You / Opponent switch in the Expansion card. The opponent's plan starts from their known,
      worked-out and assumed starts; in games with several opponents, choose the player.
- [x] The opponent's takes are kept in the link as a new field, `ox` (and `op` for which opponent),
      and in the saved plan (player marks in `map/plans.js`). The userscript doesn't send them.
- [x] A turn-by-turn comparison: both incomes, which bonus each side finishes on which turn, and the
      bonuses both plans go for, with who gets there first.
- [x] Each side expands as if the other weren't there: the comparison shows who out-expands whom,
      not who wins a fight. The page says so.

## 3. Suggest expansion

Done: a button that fills the turns with the best plan it finds, for you or the opponent, which you
can then edit like any plan.

- [x] A search, not a trained model: with no luck and straight rounding (many AWP and MTL templates
      are 0% SR), expansion against neutrals is deterministic, so trying take orders and keeping the
      best is exact and explainable. Training would need many games or a full game simulator, and
      couldn't say why it chose a plan.
- [x] Goals to choose from: the highest income by turn N, the most armies by turn N, or the earliest
      turn a chosen bonus is finished.
- [x] Beam search turn by turn: keep the 120 best positions and extend each with up to 5 takes from
      its 8 most promising border territories (by income per army left in their bonus) rather than
      every subset of takes. Uses the deployment model from step 1 (`playTurn` in `map/sim.js`).
- [x] Runs in a Web Worker so the page stays responsive; 5 turns ahead in under a second, with no
      network requests.
- [x] "Best" is against neutrals only. It doesn't plan around the opponent's moves; the comparison
      from step 2 shows where the two plans meet.
- [ ] Check it against the games to study in the strategy tips: does it find openings close to what
      strong players chose? The pages can't fetch those games, so this needs doing by hand. Checked
      so far against a search 50 to 100 times wider on Medium Earth and Belarus: the same income or
      armies in 39 of 40 cases (the miss: 23 income instead of 25 after 5 turns from three 5-army
      starts).

## 4. Armies on unpicked starts

Done: the territories you could pick that nobody picks keep their own army count, often different
from the other neutrals, and the planner now uses it.

- [x] Read the template's strategy line ("3x6 · neutrals 3/2 · …") for the armies on starts, on
      neutrals and on unpicked starts when the link leaves them out.
- [x] An Armies on unpicked starts field in the Expansion card, kept in the link as `up` and in the
      saved plan as a game fact. The userscript doesn't send it: from turn 1, `ax` already has the
      unpicked starts it can see.
- [x] Takes, Bonuses near you, the comparison and Suggest all cost unpicked starts at that count;
      the map and tooltips show it.

## 5. Suggest picks

Planned, not started.

- [ ] Run Suggest on candidate sets of starts from the territories you can pick, and rank them by
      income or armies after N turns.
- [ ] Try only the most promising starts: every combination is far too many to search.
- [ ] Show the best few sets on the map, to copy into your pick list.

## 6. Map maker

Making war.app maps without drawing software (`maker/`), one pull request per step.

- [x] The editor: blank canvas, tracing a picture, territories, connections, bonuses, checks, export
      and saved projects. The page isn't in the menus or the index yet.
- [x] Upload a test drawing to war.app to check what its wiki doesn't say. The sea rectangle, unused
      land, lettering and connection lines all show, territories with holes work, and a bonus made
      in the designer finds its box by name.
- [ ] A button in the userscript that sends the details file to war.app from its map designer. Then
      add the file format to the userscript rule in `CLAUDE.md`, and list the page in the menus and
      the index.
- [ ] Generated maps: choose the shape of the land and the number of territories, then edit.
- [ ] Real-world borders: countries and their first-level regions from Natural Earth (public domain),
      kept in the repo so the page still makes no network requests.

## Not planned

- Learning an opponent's habits from past games: it would need game histories from war.app's API,
  which needs a member's token, and the pages make no network requests.
