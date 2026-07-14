const EXTERNAL_PATTERN = /^https?:\/\//;

export function isExternalHref(href: string): boolean {
  return EXTERNAL_PATTERN.test(href);
}

/** `rel` seguro para links: agrega noopener/noreferrer en destinos externos. */
export function externalRel(href: string, rel?: string): string | undefined {
  if (rel) return rel;
  return isExternalHref(href) ? "noopener noreferrer" : undefined;
}
