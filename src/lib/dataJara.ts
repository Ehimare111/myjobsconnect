import type { DataPlace } from "@/lib/cvOffer";

/** DataJara, our sister site that sells mobile data. Set to "" to hide every DataJara advert. */
export const DATAJARA_URL = "https://www.datajara.com.ng";

/**
 * Prices shown in the adverts, for 1GB lasting 7 days. They don't update by themselves: when a price changes on
 * DataJara, change it here too. Last checked against datajara.com.ng on 1 January 2027.
 */
export const DATA_PRICES = [
  { network: "MTN", price: "₦500" },
  { network: "Airtel", price: "₦395" },
  { network: "Glo", price: "₦400" },
] as const;
/** The lowest of the prices above, for the one-line adverts. */
export const DATA_FROM = "₦395";

/** A link to DataJara that tells its analytics which advert the visitor came from. */
export const dataJaraLink = (place: DataPlace) =>
  `${DATAJARA_URL}/?utm_source=myjobsconnect&utm_medium=website&utm_campaign=${place}`;
