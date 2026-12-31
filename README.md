# War.app tools

Static calculators for war.app strategy, served at https://pdxlife.github.io/wl-tools/ and
linked from the [strategy guide](https://custom.wl-stats.com/strategy). Each tool keeps its
settings in the address after `#`, so a link brings them back. The look is shared in `style.css`,
with a light and a dark theme: `theme.js` follows the system setting until a visitor picks one in
the menu, and remembers that choice in the browser;
a new tool is a folder with its own `index.html`, plus a link in each page's menu and in the index.

## Pick combinations (`picks/`)

For games with manual distribution: 1v1, 2v2, 3v3 and free for all with 3 to 6 players. It shows
every set of your picks you can end up with and from which places in the pick order, which results
tell you your place (and so, with cyclic move order, when you move first), whether you can be shut
out of a region of picks, and which picks you can lose together.
Once starts are handed out, What you got takes the picks you started with, the rest counting as
random starts, and finds that result: what it tells you and how it happens. The link keeps them as
`got=`, such as `got=1-3-4-7`.

Starts are handed out one at a time, forwards then backwards: first, second, second, first, ... in
1v1, and 1st, 2nd, 3rd, 4th, 4th, 3rd, ... with four players. Each player gets the highest free
pick on their list, or a random start once it runs out. Every other player's list can be anything,
so `picks/picks.js` walks every choice they can make; teammates count like anyone else. Each run of
other players' turns is handled at once, and picks too far down the list to reach you are dropped,
which keeps the largest settings to well under a second.

Its Template search box, which matches names, lists, starts and move order, fills in the game, starts and move order of an AWP, MTL or Clan League template.
The settings come from [wl-stats](https://custom.wl-stats.com/templates) and are kept in
`picks/templates.js`, since the page makes no network requests. Templates where players don't pick, or
that have more starts than the page handles, are left out.

Its Read the settings of a game box fills in the same settings from pasted text: a war.app game's
Settings window, the settings table on wl-stats, `Label: value` lines such as `Territory limit: 4`
or `Move order: Cycle`, the settings JSON from the war.app API, or a template link. A game's
Settings window doesn't say how many players there are, so the game is then picked by hand. `picks/settings.js` reads it. It warns when starts are
handed out automatically, or when the size or number of starts is more than the page handles.
A link can carry such text as `settings=` after `#`: the page reads it as if pasted, then drops it
from the address.

### Links from the userscript

The [Tidy up your Dashboard](https://github.com/pdxLife/warlight-muli-script) userscript adds a
Pick combinations button to war.app games in picking, and from turn 1 on to games with manual
distribution. It opens this page with what it reads from the game, so these must keep working:

- The address `/wl-tools/picks/`. If the page moves, keep a redirect or update `PICK_TOOL_URL` in
  the userscript.
- `g`: the game, one of the `GAMES` ids in `picks/picks.js` (`1v1`, `2v2`, `3v3`, `ffa3` to `ffa6`).
- `s`: starts per player.
- `p`: the player's picks in order, separated by `|` (the userscript strips `|` from names). After
  distribution, the pick list as the player committed it.
- `got`: only after distribution, the positions in `p` (1 to 16) of the picks the player started
  with, sorted and joined with `-`, for example `got=1-3-4-7`. Starts that weren't on the list are
  left out, so the page counts them as random.
- `settings`: war.app's Settings window as `Label:` and value lines, only `Template Used`, `Teams`,
  `Automatic or Manual distribution`, `Territory limit per player` and `Move order`, for example
  `Territory limit per player:\n6\nMove order:\nCycle`. These are war.app's own labels, so
  `picks/settings.js` has to keep reading them.

Any of them can be missing: no `settings` until the player has opened the game's Settings window,
no `p` before the first pick, no `got` while picking or when none of the player's picks came
through. The userscript never sends `n`, `m`, `t`, `r`, `k` or `z`.

To refresh the template list:

```bash
npm run templates
```

## Strategy tips

When a template is chosen, the picks page and the planner show its tips from the
[strategy guide](https://custom.wl-stats.com/strategy#templates) in a folded card: the settings at a
glance, the cards, the summary, the tips and the games to study, with a link to the full strategy on
Custom Tournaments. The planner also finds the template from the map, game and starts when only
one template fits. The card remembers whether you left it open.

The tips are copied into `picks/strategy.js`. Refresh them after changing the guide:

```
npm run strategy
```

Cards are matched to the picks list by template ID, MTL ladder cards by name, and the
`SAME_AS` list in `scripts/fetch-strategy.js` covers cards whose names differ.

## Planner (`planner/`)

Draws a war.app map with its bonuses and lets you number your picks, mark wastelands, and pin notes
and arrows to territories, with undo and redo. Open in Pick combinations sends the pick list to the
picks page as its `p`. The Template box opens the map of an AWP, MTL or Clan League template with
its game and starts, from the same list as the picks page. The page used to be at `map/`, which now
only forwards here with everything after the address, for old links and older userscripts.
Everything is kept after `#`:

- `m`: the war.app map ID, as in `war.app/Map/<ID>` and on wl-stats; it picks the file in `planner/maps/`.
- `gid`: the war.app game ID; `pl`: the page's own key for a plan with no game. Either names the
  saved plan.
- `g`, `s`: the game and starts, as on the picks page; they cap the pick list.
- `p`: your picks in order, `w`: wastelands, `pk`: the territories you can pick, all territory IDs
  joined with `-`.
- `na`, `wa`: the armies on neutrals and on wastelands; `up`: the armies on starts nobody picks (the
  territories in `pk` left neutral), when you changed them.
- `a`: arrows as `from_to` pairs joined with `,`; `t`: a note as `id:text`, once per note; `c=1`:
  bonus colours instead of plain territories.
- After picking: `st`, every player's territories at the start of turn 1, you first, players joined
  with `,` and IDs with `-` (empty for a player the fog hid); `sn` their names joined with `|`; `sc`
  their war.app colours as hex without `#`, joined with `-` (empty for none); `sm` their teams joined
  with `-`, left out when there are no teams; `sa` the armies on your starts; `ax` the neutrals whose
  armies differ from `na` and `wa`, as `id.armies` joined with `-`.
- `x`: your takes in the expansion planner, turns joined with `,` and IDs with `-`. A turn written as
  orders starts with `o`, then its orders joined with `-`: `d` territory `.` armies for a deploy, `a`
  from `.` to `.` armies for an attack or transfer, as in `o-d21.2-a21.39.3`. `in`, `ko`, `kd`,
  `pt`: its base income, attack and defence kill rates in percent, and territories per army, when you
  changed them.
- `as`: the territories where you assume another player starts, joined with `-`.
- `pc`: player colours you chose, written like `sc`, empty for a player left in their war.app colour.
- `ox`: the opponent's takes, written like `x`; `op`: which opponent they belong to, as the player's
  place in `st` (counting from 0, you first), left out for the first opponent.

With `st` the map shows everyone's starts in their colours, the Starts card lists the players (click
a player's swatch to change their colour when two look alike, and ↺ to go back), and
the Take tool and the Expansion card plan your expansion: pick a turn and click the neutrals you'd
take on it. Each turn shows its income (the base income plus the bonuses you hold as it starts; with
an army per few territories, as on French Brawl, the base income is a floor: at one per 2, 10
territories pay 5 instead of 4),
what each take costs for sure with no luck and straight rounding (the same sums as the Attack page),
where it attacks from, and where to deploy. A take attacks from a bordering territory held as its
turn started; one army stays behind, the armies already there count first, and the rest is deployed
there. Where a take could come from several territories, the turn's sources are chosen together, so
one take doesn't use up the armies another needs. Income a turn doesn't need can be deployed for a later take
on any territory held as that turn started, so the advice may say "3 on Argentina for turn 2"; what's
left is "where you like". A turn is short when its income can't cover its takes. The selected turn's
deployments show on the map as green badges. Local deployments and multi-attack aren't counted. The
base income, kill rates and territories per army come from the template's strategy line when the
game matches one, else 5, 60% and 70%, and none. The same line gives the armies on starts, on neutrals and on starts nobody
picks when the link leaves them out (`sa`, `na`, `up`), else starts have 1 and the other two 2.
**Write turn N as orders** turns the chosen turn into war.app orders, starting from what the planner
worked out: deploys, then attacks and transfers in order, each with its armies, which you can change
or drop. With the Take tool, click your territory to attack from it, then a territory next to it; click
it again to deploy 1 more there. Clicking a neutral on its own attacks it from your territory next to
it with the most to spare. An attack with too few armies deploys what it lacks, while income lasts.
The page plays them as war.app would, with no luck and straight rounding: deploys only on what you
held as the turn started and up to its income, one army stays behind, armies that moved can't move
again, and a failed attack leaves the neutral with what survived, for the turns after. Attacks on
other players are kept but not played out. **Plan turn N by takes** goes back.
Armies on unpicked starts, shown when the link has `pk`, sets the last: before picking, every
territory you could pick that isn't a start counts as one nobody picks. Bonuses near you lists the bonuses you hold part of or border, with the
armies to take the rest, cheapest per income first and those another player is in last. Clear
takes starts the plan over from turn 1 and keeps your picks and guesses.

The You / Opponent switch in the Expansion card plans the opponent's expansion the same way, from
their starts: known ones, and those worked out or assumed when they can only be theirs (in 1v1, or
when the chosen opponent's own starts are hidden). With several opponents, choose the player under
the switch. Their takes show on the map in their colour, faded while you edit your own plan. Once
either plan has takes, the comparison card shows both incomes turn by turn and the bonuses finished
on each, the bonuses both plans reach into with who finishes first, and the territories both take
with who gets there first. Each plan expands as if the other weren't there: it shows who
out-expands whom, not who wins a fight where they meet.

Suggest expansion fills the turns with the best plan it finds, for whichever side the switch shows.
Choose a goal: the most income or the most armies by a turn (armies count income not yet deployed),
or finishing a chosen bonus as soon as possible. It keeps the turns before the chosen one and plans
from there, and Undo puts your plan back. It's a beam search (`map/suggest.js`) run in a Web Worker:
turn by turn it keeps the 120 best positions, each extended by up to 5 takes from its 8 most
promising border territories, and every turn must be covered in full by the deployment model above.
It's exact for the sums the page uses but not exhaustive: against a search 50 to 100 times wider it
found the same result in 39 of 40 test cases, each in under a second. It plans against neutrals
only, not around other players' moves.

INSS maps (Aseridith Islands, Biomes of Americas and others) pay by how many of a bonus's territories
you hold. The map builds that from unlabelled bonuses, one for each combination of territories; the
page folds them into the labelled bonus they sit in, which pays their sum as war.app does. Its
tooltip shows what it pays for each number held, a turn lists it as "Marbrand 2/3 +3" when its pay
changes, and Bonuses near you counts what finishing it adds to what it pays now. Bonus values are
the map's own: a template that overrides them isn't followed.

Neighbours that don't touch are joined by a dashed line, as some maps draw them with curves the page
doesn't keep; pointing at a territory shows its links in bold. On maps with more than 150 such
links (Hopscotch), only the links of the territory you point at are drawn.

Before picking the Take tool works too: your first picks, as many as the game's starts, count as
your starts, and Armies on starts (`sa`) sets their armies. The Assume tool marks where you think
another player starts, drawn dashed in the opponent's colour when there's only one, else grey. A take there
is flagged and the bonus counts as another player's. Before picking, a pick you assume another
player gets is skipped, so the next one becomes your start. After picking, the page also works out
starts the fog hides: each player gets the highest free pick on their list, so a pick ranked above
your lowest start that you didn't get was already someone else's, and is drawn like a known start. It reads your pick list as the
map shows it, so reordering the list changes what it works out.

The userscript sends `m`, `gid`, `g`, `s`, `p`, `w`, `pk`, `na` and `wa` from a game, and from turn 1
on `st`, `sn`, `sc`, `sm`, `sa` and `ax`; don't rename or drop them. It never sends `up`, `as`, `ox` or `op`; from turn 1, `ax` already
carries the unpicked starts it can see.

Plans are also saved in the browser (`localStorage`, key `wl-tools.map-plans`), one per game, and
kept 7 days after their last change, at most 50. Nothing is saved until you pick, write a note,
draw an arrow, take a territory, assume a start or name the plan. Opening a game link again keeps the link's game
facts (`g`, `s`, `pk`, `w`, `na`, `wa`, `up`, `st`, `sn`, `sc`, `sm`, `sa`, `ax`) and the saved plan's
notes, arrows, colours, both plans' takes, assumed starts and expansion settings, and its picks unless it has none. Recent plans reopens or deletes them, and a delete can be undone for 5 seconds.

Each map is a module in `planner/maps/`, made from war.app's own data: the map details its map preview
loads (territories, centres, neighbours, bonuses, distribution modes) and the map maker's drawing.
No game or sign-in is needed. Fetch them, then convert:

```bash
node planner/dev/fetch.js <folder> <map ID>...
node planner/dev/convert.js <folder>/<map ID>.map <folder>/<map ID>.hex > planner/maps/<map ID>.js
node planner/dev/index.js > planner/maps/index.js
```

`planner/maps/index.js` lists the maps the page has, so the Template box can tell which templates it
can open.

## Map maker (`maker/`)

Makes a war.app map in the browser, for people who have never made one: generate one, start from real countries,
a fantasy world or a picture such as a city plan, draw the land or trace a picture, divide it into territories, connect them over water, group them into bonuses, check the
result against war.app's rules, and export it.

The map is a grid of 2 × 2 pixel cells (`maker/grid.js`), each holding a territory number, sea (0) or
unused land (65535). So territories can't overlap, and the ones that touch are found by looking.
`maker/trace.js` turns the grid into outlines: each border is walked and smoothed once and used by
both neighbours. A territory's number is never given to another one, because war.app matches the
details to a new drawing by number.

- **Guide** (`maker/guide.js`): the text is in `maker/index.html`. **More**, beside a step's tip, opens the part named
  `guide-<step>`. Buttons are named there in `<b>`, and a test checks that they exist;
  those of War.app and the userscript are in `<strong>`, so check them by hand.
- **Drawing land** (`maker/land.js`): what's painted or outlined gets bays and headlands when it's let go, unless **Natural
  coast** is off. New sea stays inside what was drawn, so it can't reach untouched territories; very thin strokes stay
  exact. **Add island** makes a random one, with a strait to land nearby. An island or outlined land stays unused, or is
  divided at once into territories about as large as the map's others (**Divide into territories**). After an outline
  that's an undo step of its own, only new land is divided, and strips too small for a territory join the one they touch.
  **Divide land**, in the Territories step, divides one piece later.
- **A simple random map**, also **Generate a map** in the Land step (`maker/generate.js`), fills the grid with one continent, several, islands or land
  around a sea, then divides it, connects it over water, groups it into bonuses and names it
  (`maker/names.js`). The coast is a rough shape plus noise, cut at the height that gives the wanted
  share of land. Territories too small for their army number join a neighbour and large ones are split,
  so the count stays as asked. Lines over water never cross each other or pass under a territory, and
  every territory can be reached. A map that was never exported is numbered from 1 again; after an
  export the numbers go on, since war.app would give a new territory the old one's details.
- **Real borders** (`maker/picker.js`, `maker/world.js`) starts from countries chosen on a world map. They
  become whole countries, their regions as they are, or regions fitted to a number: the smallest join
  others from their country and any over twice the average size are split, unless there are more countries
  than territories. **Fit the regions**, in the Territories step, makes the map again with another number of
  territories, or with regions joined and split less or more (`limitsFor` in `maker/world.js`). The project
  keeps what the map was made from, including the seed, so nothing else about it changes. Both projections used keep areas true. Bonuses
  follow countries, and are named after them, their parts or their largest region. One of fewer than 3
  territories joins a neighbouring bonus, unless that would make more than 9. A country too small
  for its army number is drawn larger, or left out if there's no room; fitted maps also leave out tiny
  regions so far off that they'd shrink the rest. **Join small neighbouring countries** (off by default)
  instead joins countries that are too small, or under a quarter of the usual size, to each other, or
  else to the one with the longest shared border, and names the territory after them. In fitted maps it goes on until the number
  fits.
- **A fantasy world** (`maker/fantasy.js`) is made by our own copy of
  [Azgaar's Fantasy Map Generator](https://azgaar.github.io/Fantasy-Map-Generator/) in `azgaar/`, which runs hidden in a frame. The answers
  become Azgaar's settings: a town, and so a province, for each territory, and a country for about 7. The page draws
  the world itself; clicking a country leaves it out, as unused land. **Change it** (not on phones) shows Azgaar's own tools.
  A Full JSON file from Azgaar's site works too (Export, "Export to JSON", tried with version 1.164.0); its other files and its `.map` files don't.
  `maker/azgaar.js` draws the world on the grid once, with provinces as regions, then it goes through the same steps as real
  borders, sliders included. Land of no country becomes unused land. A loose part of a territory goes to the neighbour it shares
  the longest border with, from the same country if there is one, so only islands of its own lie apart (`mendSplits` in
  `maker/world.js`). High mountains can become wasteland: peaks (height 70 or more, of 100) a few
  steps apart are one range, and small ranges are left out. The project keeps the drawn world, not the file. Azgaar's
  [policy](https://github.com/Azgaar/Fantasy-Map-Generator/wiki/Policy) allows any use of the maps made there.
- **A picture to convert** (`maker/convert.js`, `maker/picture.js`), such as a city plan, is read by its colours. People say what it
  shows (districts in different colours, blocks between streets or borders, or only land and water), and click the
  water and, for blocks, a street or border. Colours are compared by how different they look (CIELAB); for water, mostly by hue, since narrow canals in
  a scan turn dull, and the dashes such a canal breaks into are joined (`joinDashes`). Labels, specks and
  thin bridges over water are ignored, and water narrower than a chosen width becomes a border, so its two sides touch.
  Lines and what's ignored are shared out between the areas beside them. An area left out becomes unused land, or sea
  if it touches no other, as a printed legend does. The areas then go through the same steps as a fantasy world, each piece of land as a
  country, so nothing is joined across water. Territories get no names, since made-up ones would be wrong for a real
  city; the picture stays under the map to read them off. A flat PNG works best. Photos and shaded or old maps are better
  traced, a wide gap in a line joins two areas, and text and bridges aren't recognised.
- **The copy of Azgaar** (`azgaar/`, version 1.164.0, MIT) is built, so don't edit it. To update it, download the source of a release, run
  `npm ci --ignore-scripts` in it, then `node maker/dev/azgaar.js <source folder>`, and set `VERSION` in `maker/fantasy.js`. That leaves out
  coats of arms (some may only be used non-commercially), textures, other languages and visitor tracking, and blocks
  connections to other sites, except for fonts. `maker/dev/azgaar-frame.js` keeps Azgaar's storage apart from ours, since its reset
  clears everything, and tells the page when a world is ready. Azgaar logs errors about goods it can't place: their rules
  are run as code, which the page doesn't allow, and maps don't use goods.
- **Wastelands** (`maker/wastes.js`) are mountains and deserts nobody can cross, off until the map's creator
  ticks them. A whole range would swallow the countries in it, so each becomes a wall along the middle of
  its area. **One pass** adds a single connection over it, **Closed** none; a part of the map that would be
  cut off completely still gets one. If all the territories facing each other over a wall already touch, there's
  nothing for a pass to join, and the page says so. Land cut off by a wall becomes a territory of its own, or wasteland if
  it's small. On any map, **Paint wasteland** draws them by hand and **Connect** adds or removes a pass.
- **Random name**, under each bonus and as a dice next to each territory's name, makes up a name that sounds like the
  others on the map (`namesLike` in `maker/names.js`). A button above the list names all territories without one.
  For a bonus, **Use "…"** offers the name more than half of its territories share, such as "Ardia" for "Northern Ardia" and
  "Southern Ardia" (`sharedName`). Without one, a bonus of one territory, or one still called "Bonus N", is offered the
  name of its largest territory.
- **Suggest bonuses** groups neighbouring territories that have no bonus. The suggested income is the
  number of territories minus 1, or minus 2 from 6 territories up when at most 2 need defending, after
  the table in war.app's [wiki](https://war.app/wiki/Map_Making_Details).
- **Check** lists what breaks war.app's [map requirements](https://war.app/wiki/Map_requirements) and,
  apart from that, design advice. Neither stops an export. A territory is too small when a circle of
  7 px radius doesn't fit in it, which holds for 2% of the territories on the maps in `planner/maps/`.
- **The drawing** is an SVG of paths and rectangles only, since war.app shows no text, images or
  gradients: `Territory_<number>` for territories and `BonusLink_<name>` for bonus boxes, with the
  name cut to unaccented letters and digits. Lettering is traced into shapes. war.app draws
  territories over everything but the boxes, so names go on the sea, unused land or wasteland, in dark or
  light lettering to suit. They keep apart and go beside their own bonus's land where there's room. A name that would end up more
  than 50 px from it is left out, and the Bonuses step says how many are missing. A pass over
  wasteland is drawn thicker than a line over water, since it's short. Lines are straight or round, all of them or one
  by one. A line starts at the nearest points of its two territories. If other territories would hide it, it looks for the
  shortest line between their coasts that stays in view, rounder if needed (`route` in `maker/export.js`). Dragging its
  ends or middle fixes it in place. Round lines are exported as short straight pieces.
- **The details file** holds what the drawing can't: `{ "format": "wl-tools-map", "version": 1, "name",
  "commands" }`, where `commands` are those of war.app's
  [Set map details API](https://war.app/wiki/Set_map_details_API): `setTerritoryName`,
  `setTerritoryCenterPoint`, `addTerritoryConnection`, `addBonus` and `addTerritoryToBonus`. It never
  holds an email or API token. war.app only accepts these calls from its own pages, so this page
  can't send them. The userscript's **Fill in from Map maker** button in war.app's map designer reads
  this file (from 3.91.0) and sends them. It refuses a file with any other command or value, so a new
  one needs a userscript release first.

The borders are in `maker/borders.js`, which only loads when Real borders is chosen. It's made from
[Natural Earth](https://www.naturalearthdata.com/) (public domain), simplified so that neighbours still
share their lines. Natural Earth shows who controls an area; `maker/dev/borders.js` puts Crimea in
Ukraine, Northern Cyprus in Cyprus, Somaliland in Somalia, Baikonur in Kazakhstan, Guantanamo Bay in
Cuba and the Siachen Glacier in India. It also splits Russia at the Urals and lists far-off parts such as Alaska on their own. To make it
again, download `ne_10m_admin_1_states_provinces.geojson`, `ne_10m_lakes.geojson` and
`ne_10m_geography_regions_polys.geojson` (mountains and deserts) from
[natural-earth-vector](https://github.com/nvkelso/natural-earth-vector/tree/master/geojson), then:

```bash
node maker/dev/borders.js <regions.geojson> <lakes.geojson> <areas.geojson> > maker/borders.js
```

Maps are saved in the browser (IndexedDB, `wl-tools-maker`) with no expiry, and can be saved and
opened as a project file. The picture you trace or convert stays in the browser: it's in neither the project file
nor the export. Maps that wrap round the edge and custom distribution modes aren't supported.

## Attack odds (`attack/`)

The chance that an attack takes a territory, how many armies move in or are left on each side if
it fails, and the fewest attackers that take it every time, or 99%, 90%, 75% or 50% of the time.
It uses the blockade calculator's combat model, so the two agree on kill rates, luck and rounding.
"Every time" means no roll can fail, not a chance that rounds to 100%.

## Blockade calculator (`blockade/`)

Sizes a blockade with a failed transfer-only, which locks armies in place, and a percentage
transfer back as the last order, so the blockade has the size you want whether or not you are
attacked. Combat, rounding, luck and the stand-guard rule follow the war.app wiki; marked armies
stay marked when the stack is hit, as in GiantFrog's formulas in the "Blockade pro" forum thread.

## Run it

No build step. Serve the folder and open it:

```bash
python3 -m http.server 8790
```

```bash
npm test
```
