// Call it, do not cache the result in a module constant: on Workers,
// process.env is filled on the first request.
export function isProductionSite(): boolean {
  return process.env.SITE_ENV === "production";
}
