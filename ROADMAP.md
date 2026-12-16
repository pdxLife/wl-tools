# Roadmap

Planned work on the map planner's expansion tools, in the order it should land: each step builds on
the one before. Tick items off here when they land.

## 1. Deployment advice

Today the expansion planner counts all your armies wherever they stand: a take only has to border a
territory you held as the turn started, so a plan can look affordable while the armies are across
the map. Make it follow where armies are:

- [ ] Each take attacks from a bordering territory you held as the turn started; territories taken
      that turn can't attack until the next one.
- [ ] One army stays behind: an attack uses at most all but one of a territory's armies.
- [ ] Armies already on the attacking territory count first (start armies, survivors of earlier
      takes), and the rest is deployed: "Deploy 2 on Argentina, attack Brazil with 3".
- [ ] A turn is short when its income can't cover the takes from territories next to them; armies
      stuck elsewhere don't hide that.
- [ ] Still no luck and straight rounding, as now. Local deployments and multi-attack aren't
      modelled; say so on the page.

## 2. Opponent plan and comparison

- [ ] A You / Opponent switch in the Expansion card. The opponent's plan starts from their known,
      worked-out and assumed starts; in games with several opponents, choose the player.
- [ ] The opponent's takes are kept in the link as a new field, `ox`, and in the saved plan (a
      player mark in `map/plans.js`). The userscript doesn't send it.
- [ ] A turn-by-turn comparison: both incomes, which bonus each side finishes on which turn, and the
      bonuses both plans go for, with who gets there first.
- [ ] Each side expands as if the other weren't there: the comparison shows who out-expands whom,
      not who wins a fight. Say so on the page.

## 3. Suggest expansion

A button that fills the turns with the best plan it finds, for you or the opponent, which you can
then edit like any plan.

- [ ] A search, not a trained model: with no luck and straight rounding (many AWP and MTL templates
      are 0% SR), expansion against neutrals is deterministic, so trying take orders and keeping the
      best is exact and explainable. Training would need many games or a full game simulator, and
      couldn't say why it chose a plan.
- [ ] Goals to choose from: the highest income by turn N, the most armies by turn N, or the earliest
      turn a chosen bonus is finished.
- [ ] Beam search turn by turn: keep the few hundred best positions and expand each with realistic
      moves (pushes into a nearby bonus, single takes on the border) rather than every subset of
      takes. Uses the deployment model from step 1.
- [ ] Runs in a Web Worker so the page stays responsive; about 5 turns ahead in around a second, with
      no network requests.
- [ ] "Best" is against neutrals only. It doesn't plan around the opponent's moves; the comparison
      from step 2 shows where the two plans meet.
- [ ] Check it against the games to study in the strategy tips: does it find openings close to what
      strong players chose?

## Not planned

- Learning an opponent's habits from past games: it would need game histories from war.app's API,
  which needs a member's token, and the pages make no network requests.
