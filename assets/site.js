/* En-tête et pied de page communs à toutes les pages : à modifier ici une seule fois */
{
const PAGES = [
  ["index.html", "Home"],
  ["resume.html", "Resume"],
  ["research.html", "Research topics"],
  ["publications.html", "Publications"],
  ["dissemination.html", "Dissemination"]
];
const PROFILES = [
  ["HAL", "https://cv.hal.science/thibaut-devaux"],
  ["ORCID", "https://orcid.org/0000-0002-1524-0643"],
  ["Google Scholar", "https://scholar.google.com/citations?user=_NJN2JgAAAAJ"],
  ["ResearchGate", "https://www.researchgate.net/profile/Thibaut_Devaux"],
  ["LinkedIn", "https://www.linkedin.com/in/thibaut-devaux-b321655b/"]
];
const here = location.pathname.split("/").pop() || "index.html";

document.body.insertAdjacentHTML("afterbegin", `<div class="joinbar"><a target="_blank" rel="noopener" href="mailto:devaux@univ-tours.fr?subject=Internship%20%2F%20PhD%20%E2%80%94%20application"><b>Join us</b> · We are always looking for motivated students (internships, PhD) — get in touch →</a></div><header><div class="wrap">
  <a class="logo" href="index.html"><strong>Thibaut Devaux</strong><small>Associate Professor in Acoustics</small></a>
  <button class="menu-btn" aria-label="Menu" aria-expanded="false" aria-controls="mainnav"><span></span></button>
  <nav id="mainnav" aria-label="Main">${PAGES.map(([f, t]) => `<a href="${f}"${f === here ? ' class="cur" aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
</div></header>`);

{ const h = document.querySelector("header"), b = h.querySelector(".menu-btn");
  b.onclick = () => { const o = h.classList.toggle("open"); b.setAttribute("aria-expanded", o); };
  h.querySelectorAll("nav a").forEach(x => x.addEventListener("click", () => { h.classList.remove("open"); b.setAttribute("aria-expanded", false); })); }

document.body.insertAdjacentHTML("beforeend", `<footer id="contact"><div class="wrap">
  <div><h3>Contact</h3>
    <p><a target="_blank" rel="noopener" href="mailto:devaux@univ-tours.fr" style="font-weight:600;font-size:17px">devaux@univ-tours.fr</a></p>
    <p>GREMAN Laboratory, UMR CNRS 7347 — INSA Centre Val de Loire</p>
    <p>3 rue de la Chocolaterie, CS 23410, 41034 Blois cedex, France</p>
    <p style="margin-top:10px">Internships, PhD &amp; postdoc: contact me directly or follow me on <a href="https://www.linkedin.com/in/thibaut-devaux-b321655b/">LinkedIn</a>.</p></div>
  <div><h3>Profiles</h3><p class="inline">${PROFILES.map(([t, u]) => `<a href="${u}">${t}</a>`).join(" · ")}</p></div>
  <div><h3>Links</h3><p class="inline"><a href="https://greman.univ-tours.fr/">GREMAN</a> · <a href="https://iut-blois.univ-tours.fr/">IUT de Blois</a> · <a href="https://www.univ-tours.fr/">Université de Tours</a></p></div>
  <p class="fine">© ${new Date().getFullYear()} Thibaut Devaux · Designed and built with the help of Claude (Anthropic) · Hosted on GitHub Pages, no ads</p>
</div></footer>`);

window.esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
window.fmtDate = d => {
  const [y, m, day] = String(d).split("-").map(Number);
  return new Date(y, (m || 1) - 1, day || 1).toLocaleDateString("en-GB", day ? {day:"numeric", month:"short", year:"numeric"} : {month:"short", year:"numeric"});
};

/* Liens externes (HAL, ORCID, DOI…) : toujours dans un nouvel onglet, y compris les liens ajoutés après coup */
const isExt = a => /^https?:/i.test(a.getAttribute("href") || "") && a.hostname !== location.hostname;
const markExt = root => root.querySelectorAll("a[href]").forEach(a => { if (isExt(a)) { a.target = "_blank"; a.rel = "noopener"; } });
document.addEventListener("click", e => { const a = e.target.closest && e.target.closest("a[href]"); if (a && isExt(a)) { a.target = "_blank"; a.rel = "noopener"; } }, true);
document.addEventListener("DOMContentLoaded", () => markExt(document));
markExt(document);
new MutationObserver(() => markExt(document)).observe(document.body, {childList: true, subtree: true});
}
