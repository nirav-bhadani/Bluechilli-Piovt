import { siteConfig } from "@/lib/site";
import { PivotLogo } from "@/components/brand/pivot-logo";
import { PrimaryNav } from "./primary-nav";

/** Sticky navy header, matching pivot-group.uk. */
export function SiteHeader() {
  return (
    <header className="pivot-header site-header" data-page="home">
      <div className="pivot-header__inner">
        <div className="pivot-header__brand site-branding">
          <a
            className="pivot-header__logo-link"
            href={`${siteConfig.official}/`}
            rel="home"
            aria-label="Pivot Group"
          >
            <PivotLogo />
          </a>
        </div>
        <ul className="pivot-skip-links">
          <li>
            <a className="pivot-skip-links__link" href="#primary">
              Skip to main content
            </a>
          </li>
        </ul>
        <PrimaryNav />
      </div>
    </header>
  );
}
