export function isPublicAnalyticsPath(pathname: string) {
  return !["/admin", "/api"].some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}
