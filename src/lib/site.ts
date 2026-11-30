export const SITE = {
  name: "LibreSharp",
  url: "https://libresharp.github.io",
  repo: "https://github.com/LibreSharp/LibreSharp.github.io",
  org: "https://github.com/LibreSharp",
  saasStarter: "https://libresharp.github.io/saas-starter/",
  description:
    "A free list of .NET packages that moved from open source to commercial or paid models, and the free alternatives you can use instead.",
};

export function formatChanged(changed: string): string {
  const [y, m, d] = changed.split("-");
  if (!m) return y;
  const month = new Date(Date.UTC(Number(y), Number(m) - 1, 1)).toLocaleString("en-GB", {
    month: "short",
    timeZone: "UTC",
  });
  return d ? `${Number(d)} ${month} ${y}` : `${month} ${y}`;
}

/** Facts checked longer ago than this are shown as due for a recheck. */
export const RECHECK_AFTER_MONTHS = 6;

/** True if an entry has never been checked, or was last checked over RECHECK_AFTER_MONTHS ago. */
export function needsChecking(checked: string | undefined, now = new Date()): boolean {
  if (!checked) return true;
  const due = new Date(`${checked}T00:00:00Z`);
  due.setUTCMonth(due.getUTCMonth() + RECHECK_AFTER_MONTHS);
  return due < now;
}

export function isExactVersion(v: string): boolean {
  return /^\d+(\.\d+)+$/.test(v);
}
