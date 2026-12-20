// Load Google's tag only after opt-in, and only on the client's live website.
const id = "G-7CE36M4HN4";
const domain = "amrubbishclearance.co.uk";
const choiceKey = "am.analytics.v1";
const pendingKey = "am.quote.pending";
const lifetime = 180 * 24 * 60 * 60;

type Choice = "yes" | "no" | null;
type AnalyticsWindow = Window & {
  dataLayer?: IArguments[];
  gtag?: (...args: unknown[]) => void;
} & Partial<Record<`ga-disable-${typeof id}`, boolean>>;

function getChoice(): Choice {
  try {
    const stored = JSON.parse(localStorage.getItem(choiceKey) || "null");
    if (stored && stored.until > Date.now() && ["yes", "no"].includes(stored.value)) {
      return stored.value;
    }
    if (stored) localStorage.removeItem(choiceKey);
  } catch { /* Treat missing or blocked storage as no permission. */ }
  return null;
}

function clearCookies() {
  for (const name of ["_ga", "_ga_" + id.slice(2)]) {
    for (const scope of ["", "; Domain=" + domain]) {
      document.cookie = name + "=; Max-Age=0; Path=/; SameSite=Lax; Secure" + scope;
    }
  }
}

function referral() {
  try {
    const from = new URL(document.referrer);
    if (from.hostname === "formsubmit.co" || from.origin === location.origin) return "";
    return /^https?:$/.test(from.protocol) ? from.origin + "/" : "";
  } catch { return ""; }
}

export function initAnalytics() {
  const panel = document.querySelector<HTMLElement>("#analytics-choice");
  const settings = document.querySelector<HTMLButtonElement>("#cookie-settings");
  if (!panel || !settings) return;
  const live = location.protocol === "https:" &&
    (location.hostname === domain || location.hostname === "www." + domain);
  const ga: AnalyticsWindow = window;
  const disabled = `ga-disable-${id}` as const;
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  // Use the static page URL to keep search strings, fragments and unknown paths private.
  const safePage = canonical?.href.split(/[?#]/)[0] || "https://" + domain + "/";
  const path = new URL(safePage).pathname;
  let enabled = false;
  let loaded = false;
  let pageSent = false;

  function emit(event: string, details: Record<string, string> = {}) {
    if (enabled) ga.gtag?.("event", event, { send_to: id, page_path: path, ...details });
  }

  function enable() {
    if (!live || enabled) return;
    enabled = true;
    ga[disabled] = false;
    if (!loaded) {
      loaded = true;
      ga.dataLayer = ga.dataLayer || [];
      ga.gtag = function (..._args: unknown[]) { ga.dataLayer!.push(arguments); };
      ga.gtag("consent", "default", {
        ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
        analytics_storage: "granted",
      });
      ga.gtag("js", new Date());
      ga.gtag("config", id, {
        send_page_view: false,
        page_location: safePage, page_referrer: referral(),
        cookie_expires: lifetime, cookie_update: false,
        allow_google_signals: false, allow_ad_personalization_signals: false,
      });
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
      document.head.appendChild(script);
    } else {
      ga.gtag?.("consent", "update", { analytics_storage: "granted" });
    }
    if (!pageSent) {
      pageSent = true;
      emit("page_view", { page_location: safePage, page_referrer: referral() });
    }
  }

  function apply(value: Choice) {
    panel!.hidden = value !== null;
    settings!.setAttribute("aria-expanded", String(!panel!.hidden));
    if (value === "yes") return enable();
    if (enabled || value === "no") {
      if (live) {
        ga[disabled] = true;
        if (enabled) ga.gtag?.("consent", "update", { analytics_storage: "denied" });
        if (document.cookie.split(";").some(c => /^_ga(?:_|=)/.test(c.trim()))) clearCookies();
      }
      enabled = false;
      try { sessionStorage.removeItem(pendingKey); } catch { /* No persistent state. */ }
    }
  }

  settings.hidden = false;
  settings.addEventListener("click", () => {
    panel.hidden = false;
    settings.setAttribute("aria-expanded", "true");
    panel.querySelector("button")?.focus({ preventScroll: true });
  });
  for (const button of panel.querySelectorAll<HTMLButtonElement>("[data-choice]")) {
    button.addEventListener("click", () => {
      const value = button.dataset.choice === "yes" ? "yes" : "no";
      try {
        localStorage.setItem(choiceKey, JSON.stringify({ value, until: Date.now() + lifetime * 1000 }));
      } catch { /* A choice still works for this page if the browser blocks storage. */ }
      apply(value);
      if (settings.getBoundingClientRect().top < innerHeight) settings.focus({ preventScroll: true });
    });
  }
  window.addEventListener("storage", event => {
    if (event.key === choiceKey || event.key === null) apply(getChoice());
  });
  window.addEventListener("pageshow", event => { if (event.persisted) apply(getChoice()); });
  apply(getChoice());

  document.addEventListener("click", event => {
    if (!enabled || !(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>("a[href]");
    if (!link) return;
    const position = link.closest("footer") ? "footer" : link.closest("header") ? "header"
      : link.closest('[aria-label="Quick contact"]') ? "mobile_bar" : link.closest("main") ? "body" : "top_bar";
    if (link.protocol === "tel:") emit("phone_click", { link_position: position });
    else if (link.protocol === "mailto:") emit("email_click", { link_position: position });
    else if (link.hostname === "wa.me") emit("whatsapp_click", { link_position: position });
  }, true);

  // The quote form validates on the form itself. An invalid submission is cancelled
  // before bubbling here. Never read the fields or send a lead on a button press.
  document.addEventListener("submit", event => {
    if (!enabled || event.defaultPrevented || !(event.target instanceof HTMLFormElement)
      || event.target.id !== "quote-form") return;
    try { sessionStorage.setItem(pendingKey, String(Date.now())); } catch { /* Skip attribution. */ }
  });
  if (live && enabled) {
    try {
      const pending = sessionStorage.getItem(pendingKey);
      sessionStorage.removeItem(pendingKey);
      const age = Date.now() - Number(pending);
      if (path === "/thank-you" && pending && age >= 0 && age < 15 * 60 * 1000) {
        emit("generate_lead", { method: "quote_form" });
      }
    } catch { /* Never infer an enquiry from the thank-you URL alone. */ }
  }
}
