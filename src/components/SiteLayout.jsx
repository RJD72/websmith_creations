import { useEffect, useRef, useState } from "react";
import AnalyticsConsent from "./AnalyticsConsent";
import Footer from "./Footer";
import Header from "./Header";

import {
  CONSENT_STORAGE_KEY,
  getAnalyticsConsent,
  setAnalyticsConsent,
  syncAnalyticsConsent,
} from "../lib/analytics";

const SiteLayout = ({ children }) => {
  const [consent, setConsent] = useState(getAnalyticsConsent);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  const preferencesButtonRef = useRef(null);

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === CONSENT_STORAGE_KEY || event.key === null) {
        setConsent(syncAnalyticsConsent());
      }
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const handleConsentChoice = (choice) => {
    setAnalyticsConsent(choice);
    setConsent(choice);
    setPreferencesOpen(false);

    if (preferencesOpen) {
      preferencesButtonRef.current?.focus();
    }
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Header />

      <main id="main-content">{children}</main>

      <Footer
        onOpenAnalyticsPreferences={() => setPreferencesOpen(true)}
        preferencesButtonRef={preferencesButtonRef}
      />

      <AnalyticsConsent
        consent={consent}
        preferencesOpen={preferencesOpen}
        onChoose={handleConsentChoice}
      />
    </>
  );
};

export default SiteLayout;
