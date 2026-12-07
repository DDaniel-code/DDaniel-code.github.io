// Visit counting with GoatCounter (no cookies, no stored IP addresses).
// The page has one address and many views, so each view is counted by name:
//   pages   "/", "/desk", "/work", "/work/<project>", "/path", "/about", "/contact"
//   events  "film-finished", "film-skipped-shot-N", "film-replayed", "email-copied", "link …"
// A link that ends in ?ref=<name> shows up in the dashboard with <name> as its source.
(() => {
  window.goatcounter = { no_onload: true };
  const waiting = [];
  const send = (vars) => {
    if (window.goatcounter.count) window.goatcounter.count(vars);
    else waiting.push(vars);
  };
  window.track = {
    page: (path, title) => send({ path, title }),
    event: (name, title) => send({ path: name, title: title || name, event: true }),
    // called when count.js has loaded
    flush: () => waiting.splice(0).forEach((vars) => window.goatcounter.count(vars)),
  };
})();
