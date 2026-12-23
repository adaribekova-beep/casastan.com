const $ = id => document.getElementById(id);
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
function card(p) {
  const a = el("article"), shots = el("div", "", "shots");
  (p.photos || []).forEach((src, i) => { const im = el("img"); im.src = src; im.loading = "lazy"; im.alt = `${p.title}, photo ${i + 1}`; shots.append(im); });
  if (p.id) a.id = p.id;
  if (shots.children.length) {
    shots.tabIndex = 0;
    const w = el("div", "", "wrap"); w.append(shots);
    if (shots.children.length > 1) [["p", "‹", -1, "Previous photo"], ["q", "›", 1, "Next photo"]].forEach(([c, t, d, l]) => {
      const b = el("button", t, c); b.type = "button"; b.setAttribute("aria-label", `${l}, ${p.title}`);
      b.onclick = () => shots.scrollBy({ left: d * shots.clientWidth, behavior: "smooth" }); w.append(b);
    });
    a.append(w);
  }
  a.append(el("h3", p.title));
  const facts = [p.area, p.beds && p.beds + " bedrooms", p.baths && p.baths + " bathrooms", p.built && p.built + " m² built", p.plot && p.plot + " m² plot"].filter(Boolean).join(", ");
  if (facts) a.append(el("p", facts));
  a.append(el("p", p.price || "Price on request", "price"));
  const more = el("div", "", "more");
  const ask = el("a", "Ask about this home"); ask.href = "#contact";
  ask.onclick = () => { $("topic").selectedIndex = VERDURA.includes(p) ? 0 : 1; $("t").value = `I would like to know more about ${p.title}${p.area ? ", " + p.area : ""}.`; };
  more.append(ask); a.append(more);
  const paras = [].concat(p.text || []);
  if (paras.length) { const d = el("details"); d.append(el("summary", "Full description")); paras.forEach(x => d.append(el("p", x))); a.append(d); }
  if (p.ref) a.append(el("p", "Reference " + p.ref));
  return a;
}
VERDURA.forEach(p => $("v").append(card(p)));
MARBELLA.forEach(p => $("m").append(card(p)));
$("verdura-homes").hidden = !VERDURA.length;
$("marbella-homes").hidden = !MARBELLA.length;
document.querySelectorAll("[data-topic]").forEach(a => a.addEventListener("click", () => { $("topic").selectedIndex = +a.dataset.topic; }));
if (location.hash) { const t = $(location.hash.slice(1)); if (t) t.scrollIntoView(); }
