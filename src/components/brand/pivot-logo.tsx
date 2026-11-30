import { pivotLogoSvg } from "./pivot-logo-svg";

/**
 * The Pivot Group logo, inlined as on the live site so it takes the text
 * colour of its parent (white in the header and footer). Server component:
 * keep it out of client bundles, the SVG is large.
 */
export function PivotLogo() {
  return <span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: pivotLogoSvg }} />;
}
