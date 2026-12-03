import { Landmark } from "lucide-react";

const partners = [
  { id: "rutronix", name: "Kerala State Rutronix" },
  { id: "ielts", name: "IDP IELTS" },
  { id: "pearson", name: "Pearson" },
  { id: "celpip", name: "CELPIP" },
  { id: "cambridge", name: "Cambridge English" },
  { id: "languagecert", name: "LanguageCert" },
];

function PartnerWordmark({ partner }) {
  switch (partner.id) {
    case "rutronix":
      return (
        <div className="flex items-center gap-2 text-white">
          <Landmark aria-hidden="true" size={27} strokeWidth={1.6} />
          <span className="text-[10px] font-extrabold uppercase leading-tight tracking-wide">
            Kerala State
            <br />
            Rutronix
          </span>
        </div>
      );
    case "ielts":
      return (
        <div className="flex items-center gap-2">
          <span className="text-sm font-extrabold lowercase text-emerald-200">
            idp
          </span>
          <span className="text-xl font-black tracking-tight text-amber-300">
            IELTS
          </span>
        </div>
      );
    case "pearson":
      return (
        <div className="flex items-center gap-2 text-white">
          <span className="flex size-7 items-center justify-center rounded-full bg-amber-300 text-lg font-bold text-emerald-950">
            p
          </span>
          <span className="font-serif text-xl">Pearson</span>
        </div>
      );
    case "celpip":
      return (
        <span className="text-xl font-black tracking-[0.12em] text-white">
          CELPIP
        </span>
      );
    case "cambridge":
      return (
        <span className="text-center text-[11px] font-extrabold uppercase leading-tight tracking-[0.12em] text-white">
          Cambridge
          <span className="mt-1 block text-[9px] font-semibold tracking-normal text-amber-100/75">
            English
          </span>
        </span>
      );
    case "languagecert":
      return (
        <div className="text-center text-sm font-extrabold uppercase leading-tight tracking-wide text-white">
          <span className="mx-auto mb-1 block size-2 rounded-full bg-amber-300" />
          Language
          <br />
          <span className="text-amber-300">CERT</span>
        </div>
      );
    default:
      return <span className="text-sm font-bold text-white">{partner.name}</span>;
  }
}

export default function CoursesAtMedcityPartners() {
  return (
    <section
      aria-labelledby="academy-partners-heading"
      className="mx-auto w-full max-w-[1500px] px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="relative isolate grid overflow-hidden rounded-[32px] border border-amber-100/20 bg-blue-950 px-6 py-8 text-white shadow-[0_24px_70px_-35px_rgba(15,46,38,0.38)] sm:px-8 sm:py-10 xl:grid-cols-[minmax(240px,0.8fr)_minmax(0,1.5fr)] xl:items-center xl:gap-10 xl:px-12 xl:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <span className="absolute left-0 top-0 size-52 rounded-full bg-emerald-300/15 blur-[90px] sm:size-80" />
          <span className="absolute bottom-0 right-0 size-52 rounded-full bg-amber-300/20 blur-[100px] sm:size-80" />
          <span className="absolute inset-0 bg-gradient-to-r from-white/[0.035] via-transparent to-amber-100/[0.06]" />
        </div>

        <div className="relative z-10 pb-6 xl:pb-0">
          <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-200">
            <span className="h-px w-7 bg-amber-300" />
            Our partners
          </p>
          <h2
            id="academy-partners-heading"
            className="max-w-sm text-2xl font-semibold leading-tight tracking-tight sm:text-3xl"
          >
            Language learning with names students recognize.
          </h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-white/75">
            Explore the organizations connected to our language training and
            assessment pathways.
          </p>
        </div>

        <ul className="relative z-10 grid grid-cols-2 gap-x-5 sm:grid-cols-3 sm:gap-x-8">
          {partners.map((partner) => (
            <li
              key={partner.id}
              aria-label={partner.name}
              className="flex min-h-[76px] items-center justify-center border-t border-white/15 px-1 py-4 sm:min-h-[88px]"
            >
              <PartnerWordmark partner={partner} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
