import type { DataPlace } from "@/lib/cvOffer";

/** DataJara, our sister site that sells mobile data. Set to "" to hide every DataJara advert. */
export const DATAJARA_URL = "https://www.datajara.com.ng";

/**
 * Plans shown in the adverts, chosen by the owner, who asked for their duration to be left out. They don't update by
 * themselves: when a price changes on DataJara, change it here too. Checked against datajara.com.ng on 1 January 2027:
 * Airtel 1.5GB and Glo 1.5GB are its 1-day plans. MTN 1GB at ₦300 was not
 * listed there yet (its 1GB was ₦500); the owner chose to show it anyway.
 */
export const DATA_PRICES = [
  { network: "MTN", size: "1GB", price: "₦300" },
  { network: "Airtel", size: "1.5GB", price: "₦460" },
  { network: "Glo", size: "1.5GB", price: "₦290" },
] as const;
/** The best deal above, for the adverts with room for one price. */
export const DATA_FROM = "1.5GB from ₦290";

/** A link to DataJara that tells its analytics which advert the visitor came from. */
export const dataJaraLink = (place: DataPlace) =>
  `${DATAJARA_URL}/?utm_source=myjobsconnect&utm_medium=website&utm_campaign=${place}`;
