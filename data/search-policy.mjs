/** Shared by server metadata and build/submission scripts. Preview/custom
 * builds stay private even with a copied SEO_NOINDEX=false setting.
 * @param {Record<string, string | undefined>} env
 */
export function isSearchPrivate(env = process.env) {
  return (
    env.SEO_NOINDEX === "true" ||
    (!!env.VERCEL_ENV && env.VERCEL_ENV !== "production") ||
    (!!env.VERCEL_TARGET_ENV && env.VERCEL_TARGET_ENV !== "production")
  );
}
