/**
 * Zentrale Geschäftskontaktdaten von Charter Transparenz.
 *
 * Adresse und Telefonnummer werden nur hier gepflegt und von Impressum,
 * Datenschutz, Footer, Kontaktbereich, Header und strukturierten Daten
 * übernommen.
 */
export const COMPANY = {
  name: "Charter Transparenz",
  street: "Berblingerstraße 20",
  postalCode: "88074",
  city: "Meckenbeuren",
  countryCode: "DE",
  email: "info@chartertransparenz.de",
  /** Telefonnummer zur Anzeige */
  phoneDisplay: "07542 94 79 477",
  /** Telefonnummer im E.164-Format (tel:-Links, strukturierte Daten) */
  phoneE164: "+4975429479477",
} as const;

export const PHONE_HREF = `tel:${COMPANY.phoneE164}`;

/** "88074 Meckenbeuren" */
export const COMPANY_CITY_LINE = `${COMPANY.postalCode} ${COMPANY.city}`;

/**
 * WhatsApp-Nummer (ohne "+", für wa.me-Links), entspricht 07542 94 79 477.
 */
export const WHATSAPP_NUMBER = "4975429479477";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

/**
 * Übergangshinweis nach dem Umzug nach Meckenbeuren:
 * Infoleiste unter dem Header und Beschriftung „Neue Telefonnummer“ im Desktop-Header.
 * Zum Abschalten auf false setzen.
 */
export const SHOW_RELOCATION_NOTICE = true;
