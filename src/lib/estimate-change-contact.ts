export function estimateChangeContactHref(
  branding: { email?: string | null; phone?: string | null },
  estimateNumber: string,
): string | undefined {
  if (branding.email) {
    return `mailto:${branding.email}?subject=${encodeURIComponent(`Changes to estimate ${estimateNumber}`)}`;
  }
  return branding.phone ? `tel:${branding.phone}` : undefined;
}