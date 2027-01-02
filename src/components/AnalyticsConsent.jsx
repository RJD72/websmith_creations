import { useEffect, useRef } from "react";
import {
  sanitizeAnalyticsUrl,
  trackEvent,
  trackPageView,
} from "../lib/analytics";

const AnalyticsConsent = ({ consent, preferencesOpen, onChoose }) => {
  const declineButtonRef = useRef(null);

  useEffect(() => {
    if (consent === "granted") {
      trackPageView();
    }
  }, [consent]);

  useEffect(() => {
    if (preferencesOpen) {
      declineButtonRef.current?.focus();
    }
  }, [preferencesOpen]);

  useEffect(() => {
    const trackClick = (event) => {
      if (!(event.target instanceof Element)) {
        return;
      }

      const element = event.target.closest("[data-analytics-event]");

      if (!element) {
        return;
      }

      trackEvent(element.dataset.analyticsEvent, {
        click_label: element.dataset.analyticsLabel || undefined,
        click_location: element.dataset.analyticsLocation || "unknown",
        destination_url: sanitizeAnalyticsUrl(element.href),
        client_name: element.dataset.analyticsClient || undefined,
        project_slug: element.dataset.analyticsProjectSlug || undefined,
        link_type: element.dataset.analyticsLinkType || undefined,
      });
    };

    document.addEventListener("click", trackClick);

    return () => {
      document.removeEventListener("click", trackClick);
    };
  }, []);

  if (consent && !preferencesOpen) {
    return null;
  }

  return (
    <aside className="consent-banner" aria-labelledby="analytics-consent-title">
      <div>
        <strong id="analytics-consent-title">A quick privacy choice</strong>
        <p>
          WebSmith Creations uses optional analytics to understand which pages
          are useful. Analytics is off until you choose to allow it. You can
          change your preference at any time using the footer.
        </p>
      </div>

      <div className="consent-banner__actions">
        <button
          ref={declineButtonRef}
          className="button button--secondary"
          type="button"
          onClick={() => onChoose("denied")}
        >
          Decline
        </button>

        <button
          className="button button--primary"
          type="button"
          onClick={() => onChoose("granted")}
        >
          Allow analytics
        </button>
      </div>
    </aside>
  );
};

export default AnalyticsConsent;
