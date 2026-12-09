// English city pages hidden from Google (robots noindex,follow) because they repeat the same template with
// little unique content and earned no clicks and under 500 impressions in Search Console (11 Nov to 10 Dec 2026).
// Pages stay live and keep their internal links. Hindi pages, /bank pages, state pages and core pages are never listed here.
export const THIN_EN_POST_OFFICE = new Set<string>(["delhi", "ahmedabad", "lucknow", "kanpur", "nagpur", "navi-mumbai", "patna", "bhopal", "indore", "chandigarh", "bhubaneswar", "kochi", "thiruvananthapuram", "visakhapatnam", "vijayawada", "dehradun", "ranchi", "raipur", "shimla", "jammu", "srinagar", "panaji", "gangtok", "shillong", "agartala", "kohima", "itanagar"]);
export const THIN_EN_CITY_HUB = new Set<string>(["mumbai", "delhi", "bengaluru", "hyderabad", "chennai", "kolkata", "pune", "ahmedabad", "kanpur", "navi-mumbai", "thane", "surat", "patna", "bhopal", "indore", "chandigarh", "bhubaneswar", "guwahati", "kochi", "thiruvananthapuram", "visakhapatnam", "dehradun", "ranchi", "raipur", "shimla", "srinagar", "panaji", "gangtok", "imphal", "shillong", "agartala", "aizawl", "kohima", "itanagar"]);

export const isThinEnPost = (slug: string) => THIN_EN_POST_OFFICE.has(slug);
export const isThinEnHub = (slug: string) => THIN_EN_CITY_HUB.has(slug);
export function isThinEnPath(path: string): boolean {
  const m = path.match(/^\/([a-z-]+)\/post-office$/);
  if (m) return THIN_EN_POST_OFFICE.has(m[1]);
  const h = path.match(/^\/([a-z-]+)$/);
  return !!h && THIN_EN_CITY_HUB.has(h[1]);
}
