import { createContext, useContext } from "react";

/**
 * What a static build adds to the page it publishes. Both values are plain text from the build command, and
 * a host that is not a static build leaves the default, which changes nothing on the page.
 */
export interface SiteOptions {
  /** A notice that every view shows at its top, or null for none. */
  banner: string | null;
  /**
   * The base URL of a relative link that leaves `openspec/`, with a trailing `/`, or null to leave such
   * links as written.
   */
  linkBase: string | null;
}

export const NO_SITE_OPTIONS: SiteOptions = { banner: null, linkBase: null };

export const SiteOptionsContext = createContext<SiteOptions>(NO_SITE_OPTIONS);

export function useSiteOptions(): SiteOptions {
  return useContext(SiteOptionsContext);
}
