export const CONSENT_STORAGE_KEY = "websmith-analytics-consent";
const GA_MEASUREMENT_ID = "G-D6NBCP0CZM";
const ANALYTICS_DISABLE_KEY = `ga-disable-${GA_MEASUREMENT_ID}`;

let sessionConsent;

const ALLOWED_ANALYTICS_HOSTS = new Set([
  "websmithcreations.ca",
  "www.websmithcreations.ca",
]);

const trackedPageViews = new Set();

let analyticsInitialized = false;

const isAnalyticsHost = () => {
  if (typeof window === "undefined") {
    return false;
  }

  return (
    window.location.protocol === "https:" &&
    ALLOWED_ANALYTICS_HOSTS.has(window.location.hostname)
  );
};

export const sanitizeAnalyticsUrl = (value) => {
  if (!value) {
    return undefined;
  }

  try {
    const url = new URL(value);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return undefined;
    }

    return `${url.origin}${url.pathname}`;
  } catch {
    return undefined;
  }
};

export const getAnalyticsConsent = () => {
  if (sessionConsent !== undefined) {
    return sessionConsent;
  }

  try {
    const consent = window.localStorage.getItem(CONSENT_STORAGE_KEY);

    return consent === "granted" || consent === "denied" ? consent : null;
  } catch {
    return null;
  }
};

export const syncAnalyticsConsent = () => {
  sessionConsent = undefined;

  const consent = getAnalyticsConsent();

  window[ANALYTICS_DISABLE_KEY] = consent !== "granted";

  return consent;
};

export const initializeAnalytics = () => {
  if (!isAnalyticsHost() || getAnalyticsConsent() !== "granted") {
    return false;
  }

  window[ANALYTICS_DISABLE_KEY] = false;

  if (analyticsInitialized) {
    return true;
  }

  try {
    window.dataLayer = window.dataLayer || [];

    window.gtag =
      window.gtag ||
      function gtag() {
        window.dataLayer.push(arguments);
      };

    window.gtag("js", new Date());

    window.gtag("config", GA_MEASUREMENT_ID, {
      anonymize_ip: true,
      send_page_view: false,
      page_location: sanitizeAnalyticsUrl(window.location.href),
      page_referrer: sanitizeAnalyticsUrl(document.referrer) ?? "",
    });

    if (!document.getElementById("websmith-ga4-script")) {
      const script = document.createElement("script");

      script.id = "websmith-ga4-script";
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;

      document.head.appendChild(script);
    }

    analyticsInitialized = true;

    return true;
  } catch {
    return false;
  }
};

export const setAnalyticsConsent = (consent) => {
  if (consent !== "granted" && consent !== "denied") {
    return false;
  }

  window[ANALYTICS_DISABLE_KEY] = consent !== "granted";

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, consent);

    sessionConsent = undefined;
  } catch {
    sessionConsent = consent;
  }

  if (consent === "granted") {
    initializeAnalytics();
  }

  return true;
};

export const trackPageView = () => {
  if (!initializeAnalytics()) {
    return false;
  }

  try {
    const pagePath = window.location.pathname;
    if (trackedPageViews.has(pagePath)) {
      return false;
    }

    window.gtag("event", "page_view", {
      page_location: sanitizeAnalyticsUrl(window.location.href),
      page_path: pagePath,
      page_title: document.title,
    });

    trackedPageViews.add(pagePath);

    return true;
  } catch {
    return false;
  }
};

export const trackEvent = (eventName, parameters = {}) => {
  if (!initializeAnalytics()) {
    return false;
  }

  try {
    window.gtag("event", eventName, parameters);

    return true;
  } catch {
    return false;
  }
};
