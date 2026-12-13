/** How many partner jobs go on each page while there are still our own jobs to show. */
export const PARTNERS_PER_PAGE = 5;

export type PageSlice = { ownFrom: number; ownCount: number; partnerFrom: number; partnerCount: number };

/**
 * Splits a page between our own jobs and partner jobs. Every page gets up to PARTNERS_PER_PAGE partner
 * jobs and fills the rest with our own; once either list runs out, the other fills the whole page.
 */
export function mixPage(page: number, perPage: number, ownTotal: number, partnerTotal: number): PageSlice {
  let own = 0;
  let partner = 0;
  for (let p = 1; ; p++) {
    let partnerCount = Math.min(PARTNERS_PER_PAGE, partnerTotal - partner);
    const ownCount = Math.min(perPage - partnerCount, ownTotal - own);
    partnerCount = Math.min(perPage - ownCount, partnerTotal - partner);
    if (p === page || ownCount + partnerCount === 0) {
      return p === page ? { ownFrom: own, ownCount, partnerFrom: partner, partnerCount } : { ownFrom: own, ownCount: 0, partnerFrom: partner, partnerCount: 0 };
    }
    own += ownCount;
    partner += partnerCount;
  }
}

/** Puts one partner job after every two of ours, and any partner jobs left over at the end. */
export function interleave<A, B>(own: A[], partners: B[]): (A | B)[] {
  const out: (A | B)[] = [];
  let p = 0;
  own.forEach((o, i) => {
    out.push(o);
    if (i % 2 === 1 && p < partners.length) out.push(partners[p++]);
  });
  return out.concat(partners.slice(p));
}
