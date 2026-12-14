// Small progressive enhancements. Without JS every block is readable and every phone is a tel: link.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const header = document.querySelector<HTMLElement>("[data-header]");

/* Mobile menu */
const menuBtn = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const setMenu = (open: boolean) => {
  if (!header || !menuBtn) return;
  header.classList.toggle("is-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
};
menuBtn?.addEventListener("click", () => setMenu(!header?.classList.contains("is-open")));
document.querySelectorAll<HTMLAnchorElement>("[data-nav] a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && header?.classList.contains("is-open")) { setMenu(false); menuBtn?.focus(); }
});

/* Call sheet (native dialog: Esc closes, focus returns to the opener) */
const sheet = document.querySelector<HTMLDialogElement>("#call-sheet");
let opener: HTMLElement | null = null;
const closeSheet = () => {
  if (!sheet?.open) return;
  if (reduce) { sheet.close(); return; }
  sheet.classList.add("is-closing");
  window.setTimeout(() => { sheet.classList.remove("is-closing"); sheet.close(); }, 220);
};
if (sheet && typeof sheet.showModal === "function") {
  document.querySelectorAll<HTMLElement>("[data-sheet-open]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      opener = btn;
      setMenu(false);
      sheet.showModal();
    });
  });
  sheet.querySelector("[data-sheet-close]")?.addEventListener("click", closeSheet);
  sheet.addEventListener("click", (e) => { if (e.target === sheet) closeSheet(); });
  sheet.addEventListener("close", () => opener?.focus());
  sheet.querySelectorAll("a[href^='tel:'], a[href^='viber:']").forEach((a) => a.addEventListener("click", () => window.setTimeout(closeSheet, 300)));
}

/* Header: hide the centres row after the first scroll (desktop); bottom call bar after the first screen (mobile) */
const hero = document.querySelector<HTMLElement>("#hero");
const bar = document.querySelector<HTMLElement>("[data-callbar]");
let ticking = false;
const onScroll = () => {
  ticking = false;
  const y = window.scrollY;
  header?.classList.toggle("is-compact", y > 80);
  if (bar && hero) bar.classList.toggle("is-on", hero.getBoundingClientRect().bottom < 0);
};
window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* Hover or focus on a service tile or price row lights the matching centre phone in the header */
const slots = document.querySelectorAll<HTMLElement>("[data-centre-slot]");
const light = (id: string | null) => slots.forEach((s) => s.classList.toggle("is-lit", !!id && (id === "both" || s.dataset.centreSlot === id)));
document.querySelectorAll<HTMLElement>("[data-light]").forEach((el) => {
  const id = el.dataset.light ?? null;
  el.addEventListener("pointerenter", () => light(id));
  el.addEventListener("pointerleave", () => light(null));
  el.addEventListener("focusin", () => light(id));
  el.addEventListener("focusout", () => light(null));
});

/* Doctor tabs (WAI-ARIA tabs, arrows + Home/End) */
const tablist = document.querySelector<HTMLElement>("[role='tablist']");
if (tablist) {
  const tabs = Array.from(tablist.querySelectorAll<HTMLButtonElement>("[role='tab']"));
  const select = (tab: HTMLButtonElement, focus = false) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute("aria-controls") || "");
      if (panel) {
        panel.hidden = !on;
        if (on && !reduce) { panel.classList.remove("is-in"); void panel.offsetWidth; panel.classList.add("is-in"); }
      }
    });
    tablist.style.setProperty("--tab-i", String(tabs.indexOf(tab)));
    tablist.dataset.active = tab.dataset.centre || "";
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e) => {
      let n = -1;
      if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
      if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") n = 0;
      if (e.key === "End") n = tabs.length - 1;
      if (n >= 0) { e.preventDefault(); select(tabs[n], true); }
    });
  });
  select(tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0]);
  document.documentElement.classList.add("tabs-ready");
}

/* "Інші напрямки" collapse on small screens */
const othersBtn = document.querySelector<HTMLButtonElement>("[data-others-toggle]");
othersBtn?.addEventListener("click", () => {
  const box = othersBtn.closest<HTMLElement>("[data-others]");
  const open = othersBtn.getAttribute("aria-expanded") !== "true";
  othersBtn.setAttribute("aria-expanded", String(open));
  box?.classList.toggle("is-open", open);
});
