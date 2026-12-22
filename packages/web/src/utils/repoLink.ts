// Where a relative link of a spec goes when it leaves `openspec/`.
//
// A spec at `openspec/specs/<topic>/spec.md` links a file outside `openspec/` by a path such as
// `../../../docs/canonical-json.md`. In a static build that path resolves against the URL of the page,
// which names no such file. A build that knows where the repository's files are published gives a base URL,
// and this rule resolves the link against the spec's own directory and puts the result under that base.

const SCHEME_RE = /^[a-z][a-z0-9+.-]*:/i;

function decodeSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

/**
 * The URL a relative `href` of a document in the repository directory `sourceDir` opens, or null when the
 * link is to stay as written.
 *
 * `sourceDir` is a repository-relative directory without a trailing slash (`openspec/specs/auth`).
 * `linkBase` is the base URL of the repository's files. The link stays as written when it has a scheme or
 * is absolute, is a fragment alone, stays inside `openspec/` (the app shows those files), or climbs above
 * the repository root. The query and the fragment of the link are kept.
 */
export function repoLinkUrl(href: string | undefined, sourceDir: string, linkBase: string): string | null {
  if (!href || href.startsWith("#") || href.startsWith("/") || SCHEME_RE.test(href)) return null;
  const suffixAt = href.search(/[?#]/);
  const path = suffixAt === -1 ? href : href.slice(0, suffixAt);
  const suffix = suffixAt === -1 ? "" : href.slice(suffixAt);
  if (path === "") return null;

  const segments = sourceDir === "" ? [] : sourceDir.split("/");
  for (const raw of path.split("/")) {
    if (raw === "" || raw === ".") continue;
    if (raw === "..") {
      if (segments.length === 0) return null;
      segments.pop();
    } else {
      segments.push(decodeSegment(raw));
    }
  }
  if (segments.length === 0 || segments[0] === "openspec") return null;
  const base = linkBase.endsWith("/") ? linkBase : `${linkBase}/`;
  return `${base}${segments.map(encodeURIComponent).join("/")}${suffix}`;
}
