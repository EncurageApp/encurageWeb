import React, { useState, useEffect } from "react";
import CookieConsent from "react-cookie-consent";
import { Link } from "react-router-dom";
import { CookieSettingsPopup } from "./CookieSettingsPopup";

export const CookieConsentBanner = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowBanner(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleSettingsClick = () => {
    setShowSettings(true);
  };

  const handleCloseSettings = () => {
    setShowSettings(false);
  };

  const handleLinkClick = () => {
    setShowBanner(false);
  };

  return (
    <>
      {showBanner && (
        <CookieConsent
          location="bottom"
          buttonText="Accept All"
          cookieName="EnCurage Cookies"
          enableDeclineButton
          declineButtonText="Manage Cookie Preferences"
          flipButtons
          onDecline={handleSettingsClick}
          disableStyles
          containerClasses="encurage-cookie-banner"
          buttonClasses="encurage-cookie-accept"
          declineButtonClasses="encurage-cookie-manage"
          buttonWrapperClasses="cookie-btn-container"
        >
          <h3>Cookie Policy</h3>

          <div className="encurage-cookie-copy">
            <p>
              We use cookies to enable core functionalities of this website, and
              improve your browsing experience. Some cookies are essential to
              maintain basic functionality, and are listed as “necessary”. You
              can manage your preferences for other types of cookies by tapping
              the “manage cookie preferences” button below. Visit our
              <Link
                to="/helpcenter/Privacy"
                className="cookie-btn"
                onClick={handleLinkClick}
              >
                Privacy Policy
              </Link>
              to learn more.
            </p>
          </div>
        </CookieConsent>
      )}
      {showSettings && (
        <>
          <div className="overlay"></div>
          <CookieSettingsPopup onClose={handleCloseSettings} />
        </>
      )}
    </>
  );
};
