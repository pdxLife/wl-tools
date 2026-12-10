import { STRATEGY } from "./picks/strategy.js";

const OPEN_KEY = "wl-tools.strategy-open";

function remembered() {
  try {
    return localStorage.getItem(OPEN_KEY) === "1";
  } catch {
    return false;
  }
}

function remember(open) {
  try {
    if (open) localStorage.setItem(OPEN_KEY, "1");
    else localStorage.removeItem(OPEN_KEY);
  } catch {}
}

function add(parent, tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  parent.appendChild(node);
  return node;
}

export function strategyFor(ids) {
  const found = [...new Set(ids.map((id) => STRATEGY.get(Number(id))).filter(Boolean))];
  return found.length === 1 ? found[0] : null;
}

export function renderStrategy(section, s) {
  section.hidden = !s;
  if (section.dataset.name === (s?.name ?? "")) return;
  section.dataset.name = s?.name ?? "";
  section.textContent = "";
  if (!s) return;

  const details = add(section, "details", "strategy");
  details.open = remembered();
  details.addEventListener("toggle", () => remember(details.open));
  const summary = add(details, "summary");
  add(summary, "h2", "", `Strategy · ${s.name}`);
  add(summary, "p", "strategy-glance", s.glance);
  if (s.cards) add(summary, "p", "strategy-glance", `Cards: ${s.cards}`);

  const body = add(details, "div", "strategy-body");
  if (s.summary) add(body, "p", "", s.summary);
  const tips = add(body, "ul", "strategy-tips");
  for (const tip of s.tips) add(tips, "li", "", tip);
  if (s.games.length) {
    add(body, "h3", "", "Games to study");
    const games = add(body, "ul", "strategy-games");
    for (const g of s.games) {
      const li = add(games, "li");
      const a = add(li, "a", "", String(g.id));
      a.href = `https://war.app/MultiPlayer?GameID=${g.id}`;
      a.target = "_blank";
      a.rel = "noopener";
      if (g.text) li.append(` · ${g.text}`);
    }
  }
  const more = add(body, "a", "strategy-more", "Full strategy, top games and sources on Custom Tournaments ↗");
  more.href = s.url;
  more.target = "_blank";
  more.rel = "noopener";
}
