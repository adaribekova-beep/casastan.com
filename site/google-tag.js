/* GOOGLE TAG: your Google Tag Manager container (GTM-...). It loads only after a visitor accepts.
   A plain Google Analytics ID (G-...) also works here. Empty quotes switch it off. */
const GOOGLE_TAG = "GTM-TDR2MFV8";

if (GOOGLE_TAG) {
  const KEY = "casastan-statistics";
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const save = v => { try { localStorage.setItem(KEY, v); } catch {} };
  const start = () => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
    const manager = GOOGLE_TAG.startsWith("GTM-");
    if (manager) dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    else { gtag("js", new Date()); gtag("config", GOOGLE_TAG); }
    if (location.pathname.includes("thank-you") && document.referrer.startsWith(location.origin)) gtag("event", "generate_lead");
    const s = document.createElement("script");
    s.async = true; s.src = "https://www.googletagmanager.com/" + (manager ? "gtm.js" : "gtag/js") + "?id=" + GOOGLE_TAG;
    document.head.append(s);
  };
  const ask = () => {
    if (document.getElementById("consent")) return;
    const box = document.createElement("section");
    box.id = "consent"; box.setAttribute("aria-label", "Cookie choice");
    box.innerHTML = '<p>May we use Google Analytics cookies to see how visitors use this website?</p><div><button type="button" class="btn">Accept</button><button type="button" class="btn">Decline</button></div>';
    const [yes, no] = box.querySelectorAll("button");
    yes.onclick = () => { const was = read(); save("yes"); box.remove(); if (was !== "yes") start(); };
    no.onclick = () => {
      const was = read(); save("no"); box.remove();
      if (was === "yes") {
        document.cookie.split("; ").map(c => c.split("=")[0]).filter(n => n.startsWith("_ga")).forEach(n => ["", "; domain=" + location.hostname, "; domain=." + location.hostname.replace(/^www\./, "")].forEach(d => { document.cookie = n + "=; max-age=0; path=/" + d; }));
        location.reload();
      }
    };
    document.body.append(box);
  };
  if (read() === "yes") start(); else if (read() !== "no") ask();
  const link = document.getElementById("cookies");
  if (link) { link.hidden = false; link.onclick = ask; }
}
