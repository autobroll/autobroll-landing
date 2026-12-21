import { mountMarketing, withCampaignAttribution } from "./meta-tracking.js";
import "./meta-tracking.css";

const localHost = ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);

export function attributedAppLink(target) {
  const url = new URL(target);
  if (localHost) {
    const app = new URL(import.meta.env.VITE_APP_URL || window.location.protocol + "//" + window.location.hostname + ":5173");
    url.protocol = app.protocol;
    url.host = app.host;
  }
  return withCampaignAttribution(url.href);
}

export function startLandingMarketing() {
  const apiBase = (import.meta.env.VITE_API_BASE?.trim()
    || (localHost ? window.location.protocol + "//" + window.location.hostname + ":8080" : "https://api.autobroll.io"))
    .replace(/\/$/, "");
  mountMarketing({ apiBase });

  const decorateLinks = () => {
    for (const link of document.querySelectorAll('a[href^="https://app.autobroll.io"]')) {
      if (new URL(link.href).origin !== "https://app.autobroll.io") continue;
      const href = attributedAppLink(link.href);
      if (link.href !== href) link.href = href;
    }
  };
  new MutationObserver(decorateLinks).observe(document.getElementById("root"), { childList: true, subtree: true });
  // The prerendered home hydrates before we decorate its links.
  window.setTimeout(decorateLinks, 0);
}
