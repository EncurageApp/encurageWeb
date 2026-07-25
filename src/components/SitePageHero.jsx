import { AppStoreBtn } from "./AppStoreBtn";
import { GooglePlayBtn } from "./GooglePlayBtn";

export const SitePageHero = ({
  title,
  children,
  variant,
  imageAlt,
  className = "",
}) => (
  <section
    className={`site-page-hero site-page-hero--${variant} ${className}`.trim()}
  >
    <div className="site-page-hero__copy">
      <h1>{title}</h1>
      <div className="site-page-hero__ctas" aria-label="Download encurage">
        <GooglePlayBtn />
        <AppStoreBtn />
      </div>
      <div className="site-page-hero__body">{children}</div>
    </div>
    <div
      className="site-page-hero__image"
      role="img"
      aria-label={imageAlt}
    />
  </section>
);
