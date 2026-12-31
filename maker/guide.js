const $ = (id) => document.getElementById(id);

export function setupGuide() {
  const guide = $("guide");
  let from = null;

  const show = (open) => {
    guide.hidden = !open;
    document.body.classList.toggle("guided", open);
    $("showGuide").setAttribute("aria-expanded", open);
  };
  const close = () => {
    show(false);
    from?.focus();
  };
  const open = (part, button) => {
    if (!guide.contains(button)) from = button;
    show(true);
    if (!part) return $("closeGuide").focus();
    part.open = true;
    part.querySelector("summary").focus({ preventScroll: true });
    guide.scrollTop += part.getBoundingClientRect().top - guide.getBoundingClientRect().top - guide.querySelector(".guide-head").offsetHeight;
  };

  $("showGuide").onclick = () => (guide.hidden ? open(null, $("showGuide")) : close());
  $("closeGuide").onclick = close;
  guide.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    e.stopPropagation();
    close();
  });
  document.addEventListener("click", (e) => {
    const more = e.target.closest("[data-guide]");
    if (more) open($(`guide-${more.dataset.guide}`), more);
  });
}
