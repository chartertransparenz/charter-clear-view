import { Phone } from "lucide-react";
import { COMPANY, PHONE_HREF, SHOW_RELOCATION_NOTICE } from "@/config/contact";

/**
 * Schmale Infoleiste direkt unter dem festen Header (nicht fixiert, scrollt mit).
 * Der Wrapper reserviert per pt-16 den Platz des 4rem-Headers und gibt ihn per
 * -mb-16 wieder frei, sodass der Seiteninhalt nur um die Höhe der Leiste
 * nach unten rückt – unabhängig davon, wie die jeweilige Seite ihren
 * Header-Abstand gelöst hat.
 */
const RelocationNotice = () => {
  if (!SHOW_RELOCATION_NOTICE) return null;

  return (
    <div className="relative z-40 pt-16 -mb-16 pointer-events-none">
      <div
        role="note"
        className="pointer-events-auto border-b border-[#FF7300]/40 bg-[#F4F7F9] text-[#08235A]"
      >
        <p className="container mx-auto px-4 py-2 text-center text-sm leading-snug">
          <Phone
            className="mr-1.5 inline-block h-4 w-4 align-[-3px] text-[#FF7300]"
            aria-hidden="true"
          />
          <strong className="font-semibold">Wir sind umgezogen!</strong>{" "}
          Sie erreichen uns ab sofort unter unserer neuen Telefonnummer{" "}
          <a
            href={PHONE_HREF}
            className="whitespace-nowrap font-semibold underline decoration-[#FF7300] decoration-2 underline-offset-2 hover:text-[#FF7300]"
          >
            {COMPANY.phoneDisplay}
          </a>
          .
        </p>
      </div>
    </div>
  );
};

export default RelocationNotice;
