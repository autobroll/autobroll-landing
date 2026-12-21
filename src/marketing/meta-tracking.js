// Kept identical in the independently deployed landing and app repositories.
const configuredPixelId = import.meta.env?.VITE_META_PIXEL_ID?.trim() || "";
const pixelId = /^\d+$/.test(configuredPixelId) ? configuredPixelId : "";
const consentCookie = "autobroll_marketing";
const consentMaxAge = 180 * 24 * 60 * 60;
const attributionMaxAge = 90 * 24 * 60 * 60;
const consentPattern = /^(\d{13})\.[0-9a-f-]{36}$/i;
const attributionPattern = /^fb\.\d+\.\d{13}\.[A-Za-z0-9_-]+$/;
const clickPattern = /^[A-Za-z0-9_-]{1,400}$/;
const campaignPattern = /^[\p{L}\p{M}\p{N} _.,~+:/-]{1,255}$/u;
const publicPath = /^\/(?:[a-z][a-z-]*(?:\/[a-z][a-z-]*)*\/?)?$/;
const privatePath = /(?:^|\/)(?:admin|control-room[^/]*|review|render[^/]*|motion-thumbnail-render)(?:\/|$)/i;
const registrationIds = new Set();
const pendingRevocations = new Set();
let revocationInFlight = false;
let pixel;
let pixelReady = false;
let pixelInitialized = false;
let pixelGranted = false;
let pendingEvents = [];
let lastRoute = null;

function readCookie(name) {
  try {
    return document.cookie.split(";").map((entry) => entry.trim())
      .find((entry) => entry.startsWith(name + "="))?.slice(name.length + 1) || "";
  } catch {
    return "";
  }
}

function writeCookie(name, value, maxAge, shared = true) {
  const { hostname, protocol } = window.location;
  const domain = shared && (hostname === "autobroll.io" || hostname.endsWith(".autobroll.io"))
    ? "; Domain=.autobroll.io"
    : "";
  const secure = protocol === "https:" ? "; Secure" : "";
  try {
    document.cookie = name + "=" + value + "; Path=/; Max-Age=" + maxAge + "; SameSite=Lax" + domain + secure;
  } catch {}
}

function consentId() {
  const value = readCookie(consentCookie);
  const match = value.match(consentPattern);
  const age = match ? Date.now() - Number(match[1]) : Infinity;
  return age >= 0 && age < consentMaxAge * 1000 ? value : "";
}

export function hasMarketingConsent() {
  return Boolean(consentId());
}

function clickId(url) {
  const value = url.searchParams.get("fbclid") || "";
  return clickPattern.test(value) ? value : "";
}

function isCampaign(key, value) {
  if (!/^utm_[a-z0-9_]+$/i.test(key) || !campaignPattern.test(value)) return false;
  if (/^utm_id$/i.test(key) && /^\d+$/.test(value)) return true;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return true;
  return !/^(?:\+?\d[ .-]*){7,}$/.test(value);
}

export function withCampaignAttribution(target, source = window.location.href) {
  const input = new URL(source);
  const url = new URL(target, input);
  for (const [key, value] of input.searchParams) {
    if (isCampaign(key, value) || (key === "fbclid" && clickPattern.test(value))) {
      url.searchParams.set(key, value);
    }
  }
  return url.href;
}

function attributionCookies() {
  const fbclid = clickId(new URL(window.location.href));
  const currentFbp = readCookie("_fbp");
  const currentFbc = readCookie("_fbc");
  const fbp = attributionPattern.test(currentFbp)
    ? currentFbp
    : "fb.1." + Date.now() + "." + crypto.getRandomValues(new Uint32Array(1))[0];
  const fbc = attributionPattern.test(currentFbc)
    ? currentFbc
    : fbclid ? "fb.1." + Date.now() + "." + fbclid : "";
  writeCookie("_fbp", fbp, attributionMaxAge);
  if (fbc) writeCookie("_fbc", fbc, attributionMaxAge);
  return { fbp, fbc, fbclid };
}

function routeUrl(url) {
  const route = url.hash.startsWith("#/") ? url.hash.slice(1).split("?")[0] : "";
  const path = publicPath.test(url.pathname) && !privatePath.test(url.pathname) ? url.pathname : "/";
  return url.origin + path + (publicPath.test(route) && !privatePath.test(route) ? "#" + route : "");
}

export function getMarketingAttribution() {
  if (!pixelId || !hasMarketingConsent()) return undefined;
  try {
    return { ...attributionCookies(), eventSourceUrl: routeUrl(new URL(window.location.href)) };
  } catch {
    return undefined;
  }
}

function isRenderSurface(url) {
  const renderPath = /(?:^|\/)(?:render(?:-[a-z0-9-]+)?|remotion-preview|motion-thumbnail-render)(?:\/|$)/i;
  const hash = url.hash.slice(1).split("?")[0];
  return renderPath.test(url.pathname) || renderPath.test(hash)
    || url.searchParams.get("renderPreview") === "1" || url.searchParams.get("remotionPreview") === "1";
}

function pixelSafeUrl(url) {
  if (isRenderSurface(url)) return false;
  if (!publicPath.test(url.pathname) || privatePath.test(url.pathname)) return false;
  const [hash, search = ""] = url.hash.slice(1).split("?");
  if (hash && (hash.startsWith("/") ? !publicPath.test(hash) || privatePath.test(hash) : !/^[a-z-]+$/.test(hash))) {
    return false;
  }
  return [...url.searchParams, ...new URLSearchParams(search)].every(([key, value]) =>
    isCampaign(key, value)
    || (key === "fbclid" && clickPattern.test(value))
    || (key === "checkout" && /^(plan|credits|billing)$/.test(value))
    || (key === "result" && /^(success|cancel)$/.test(value))
    || (key === "openCredits" && value === "1"));
}

function maySendPixel() {
  return pixelId && hasMarketingConsent()
    && pixelSafeUrl(new URL(window.location.href))
    && (!document.referrer || pixelSafeUrl(new URL(document.referrer)));
}

function loadPixel() {
  if (pixel) return;
  pixel = function () {
    if (pixel.callMethod) pixel.callMethod.apply(pixel, arguments);
    else pixel.queue.push(arguments);
  };
  pixel.push = pixel;
  pixel.loaded = true;
  pixel.version = "2.0";
  pixel.queue = [];
  pixel.disablePushState = true;
  window.fbq = window._fbq = pixel;

  const script = document.createElement("script");
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.onload = () => {
    pixelReady = true;
    syncPixelConsent();
    const events = pendingEvents;
    pendingEvents = [];
    for (const [name, props, eventId] of events) sendPixel(name, props, eventId);
  };
  script.onerror = () => { pendingEvents = []; };
  document.head.append(script);
}

function syncPixelConsent() {
  const granted = Boolean(maySendPixel());
  if (pixelReady && pixelGranted !== granted) {
    pixelGranted = granted;
    pixel("consent", granted ? "grant" : "revoke");
    if (granted && !pixelInitialized) {
      pixel("set", "autoConfig", false, pixelId);
      pixel("init", pixelId);
      pixelInitialized = true;
    }
  }
  if (!granted) pendingEvents = [];
  return granted;
}

function sendPixel(name, props = {}, eventId) {
  if (!syncPixelConsent()) return;
  if (!pixelReady) {
    loadPixel();
    if (pendingEvents.length < 20) pendingEvents.push([name, props, eventId]);
    return;
  }
  const args = eventId ? [props, { eventID: eventId }] : [props];
  pixel("trackSingle", pixelId, name, ...args);
}

export function trackRegistration(eventId) {
  if (!/^registration-[0-9a-f-]{36}$/i.test(eventId || "") || registrationIds.has(eventId) || !maySendPixel()) return;
  registrationIds.add(eventId);
  sendPixel("CompleteRegistration", {}, eventId);
}

export function trackCheckout(payment) {
  if (payment && Number.isFinite(payment.value) && /^[A-Z]{3}$/.test(payment.currency)) {
    sendPixel("InitiateCheckout", { value: payment.value, currency: payment.currency });
  }
}

export function trackPageView(app = false) {
  if (!syncPixelConsent()) {
    lastRoute = null;
    return;
  }
  const url = new URL(window.location.href);
  const route = app
    ? (url.hash.startsWith("#/") ? url.hash.slice(1).split("?")[0] : url.pathname === "/" ? "/upload" : url.pathname)
    : url.pathname;
  if (route === lastRoute) return;
  lastRoute = route;
  getMarketingAttribution();
  // Retain the route at the time of each PageView even while the SDK is loading.
  sendPixel("PageView", { page_path: route });
}

const copy = {
  en: {
    title: "Marketing cookies",
    text: "Allow Meta cookies to measure sign-ups and purchases and improve Autobroll ads. You can change your choice anytime.",
    accept: "Accept", reject: "Refuse", settings: "Cookie settings",
  },
  fr: {
    title: "Cookies publicitaires",
    text: "Autorisez les cookies Meta pour mesurer les inscriptions et les achats et améliorer les publicités Autobroll. Vous pouvez modifier votre choix à tout moment.",
    accept: "Accepter", reject: "Refuser", settings: "Préférences de cookies",
  },
};

export function cookieSettingsLabel(language) {
  return (language?.toLowerCase().startsWith("fr") ? copy.fr : copy.en).settings;
}

const revocationStorageKey = "autobroll-marketing-revocations";

function saveRevocations() {
  try { localStorage.setItem(revocationStorageKey, JSON.stringify([...pendingRevocations])); } catch {}
}

async function retryRevocations(apiBase) {
  if (revocationInFlight || !pendingRevocations.size) return;
  revocationInFlight = true;
  try {
    for (const id of pendingRevocations) {
      const response = await fetch(apiBase + "/marketing/consent/revoke", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
        keepalive: true,
        signal: AbortSignal.timeout(3000),
      });
      if (response.ok) pendingRevocations.delete(id);
    }
    saveRevocations();
  } catch {
    // Keep withdrawals pending if the API is temporarily unreachable.
  } finally {
    revocationInFlight = false;
  }
}

export function mountMarketing({ apiBase, app = false }) {
  if (document.querySelector(".ab-cookie-preferences")) return;
  const container = document.createElement("div");
  container.className = app ? "ab-cookie-preferences ab-cookie-preferences--app" : "ab-cookie-preferences";
  container.hidden = true;
  container.innerHTML = '<section id="ab-cookie-banner" class="ab-cookie-banner" aria-labelledby="ab-cookie-title">'
    + '<h2 id="ab-cookie-title"></h2><p></p><div class="ab-cookie-actions">'
    + '<button type="button"></button><button type="button"></button></div></section>';
  const banner = container.firstElementChild;
  const [title, description, actions] = banner.children;
  const [accept, reject] = actions.children;
  let bannerOpen = false;
  let opener = null;
  if (app) document.body.prepend(container);
  else document.body.append(container);

  function renderLanguage() {
    const text = document.documentElement.lang.toLowerCase().startsWith("fr") ? copy.fr : copy.en;
    title.textContent = text.title;
    description.textContent = text.text;
    accept.textContent = text.accept;
    reject.textContent = text.reject;
  }

  function updateBannerVisibility() {
    container.hidden = !bannerOpen || (app && isRenderSurface(new URL(window.location.href)));
  }

  function openBanner(open) {
    bannerOpen = open;
    updateBannerVisibility();
  }

  function closeBanner() {
    openBanner(false);
    opener?.focus();
    opener = null;
  }

  function choose(accepted) {
    const previous = consentId();
    const next = accepted ? previous || Date.now() + "." + crypto.randomUUID() : "refused";
    writeCookie(consentCookie, next, consentMaxAge);
    if (!accepted) {
      if (previous) {
        pendingRevocations.add(previous);
        saveRevocations();
        void retryRevocations(apiBase);
      }
      for (const name of ["_fbp", "_fbc"]) {
        writeCookie(name, "", 0);
        writeCookie(name, "", 0, false);
      }
    }
    lastChoice = readCookie(consentCookie);
    closeBanner();
    trackPageView(app);
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest?.("a.ab-cookie-settings");
    if (!link) return;
    event.preventDefault();
    opener = link;
    openBanner(true);
    if (!container.hidden) accept.focus();
  });
  accept.addEventListener("click", () => choose(true));
  reject.addEventListener("click", () => choose(false));
  banner.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && (hasMarketingConsent() || readCookie(consentCookie) === "refused")) {
      closeBanner();
    }
  });

  renderLanguage();
  new MutationObserver(renderLanguage).observe(document.documentElement, { attributeFilter: ["lang"] });
  let lastChoice = readCookie(consentCookie);
  openBanner(!hasMarketingConsent() && lastChoice !== "refused");
  function refresh() {
    const choice = readCookie(consentCookie);
    if (choice !== lastChoice) {
      lastChoice = choice;
      bannerOpen = !hasMarketingConsent() && choice !== "refused";
      opener = null;
    }
    updateBannerVisibility();
    trackPageView(app);
  }
  try {
    const saved = JSON.parse(localStorage.getItem(revocationStorageKey) || "[]");
    for (const id of saved) if (consentPattern.test(id)) pendingRevocations.add(id);
  } catch {}
  void retryRevocations(apiBase);
  window.addEventListener("focus", () => { refresh(); void retryRevocations(apiBase); });
  window.addEventListener("pageshow", refresh);
  document.addEventListener("visibilitychange", refresh);
  window.cookieStore?.addEventListener("change", (event) => {
    if ([...event.changed, ...event.deleted].some(({ name }) => name === consentCookie)) refresh();
  });
  if (app) {
    window.addEventListener("hashchange", refresh);
    window.addEventListener("popstate", refresh);
  }
  refresh();
}
