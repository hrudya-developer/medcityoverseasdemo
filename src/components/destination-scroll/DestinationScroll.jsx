
"use client";

import Image from "next/image";

const destinations = [
  { name: "Germany", code: "de" },
  { name: "Austria", code: "at" },
  { name: "USA", code: "us" },
  { name: "Australia", code: "au" },
  { name: "Malta", code: "mt" },
  { name: "UK", code: "gb" },
  { name: "Ireland", code: "ie" },
  { name: "New Zealand", code: "nz" },
  { name: "Georgia", code: "ge" },
  { name: "France", code: "fr" },
  { name: "Sweden", code: "se" },
  { name: "Malaysia", code: "my" },
  { name: "Italy", code: "it" },
  { name: "Poland", code: "pl" },
  { name: "Dubai", code: "ae" },
  { name: "Singapore", code: "sg" },
  { name: "Switzerland", code: "ch" },
  { name: "Uzbekistan", code: "uz" },
  { name: "Kazakhstan", code: "kz" },
  { name: "Spain", code: "es" },
  { name: "Canada", code: "ca" },
  { name: "Finland", code: "fi" },
  { name: "Lithuania", code: "lt" },
  { name: "Netherlands", code: "nl" },
  { name: "Hungary", code: "hu" },
  { name: "Denmark", code: "dk" },
  { name: "Japan", code: "jp" },
  { name: "Cyprus", code: "cy" },
  { name: "Vietnam", code: "vn" },
  { name: "Mauritius", code: "mu" },
  { name: "China", code: "cn" },
  { name: "Belgium", code: "be" },
  { name: "Russia", code: "ru" },
  { name: "South Korea", code: "kr" },
  { name: "Egypt", code: "eg" },
  { name: "Kyrgyzstan", code: "kg" },
  { name: "Azerbaijan", code: "az" },
  { name: "Moldova", code: "md" },
  { name: "Portugal", code: "pt" },
  { name: "Latvia", code: "lv" },
];

const DestinationScroll = () => {
  return (
    <section
      className="overflow-hidden bg-white py-4 sm:py-5"
      aria-label="Study destinations"
    >
      <div className="relative w-full overflow-hidden py-2">
        <div className="destination-track">
          {[1, 2].map((group) => (
            <div
              key={group}
              className="destination-group"
              aria-hidden={group === 2}
            >
              {destinations.map((country) => (
                <div
                  key={country.code}
                  className="flex shrink-0 items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-2.5 py-2 shadow-[0_8px_24px_rgba(15,23,42,0.07)] transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_14px_30px_rgba(192,31,83,0.14)] sm:gap-3 sm:px-3 sm:py-2.5 lg:gap-3.5 lg:px-4 lg:py-3"
                >
                  <div className="relative h-10 w-14 shrink-0 overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm sm:h-12 sm:w-[4.5rem] md:h-14 md:w-20 lg:h-[3.75rem] lg:w-[5.5rem]">
                    <Image
                      src={`https://flagcdn.com/w320/${country.code}.png`}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 96px, (min-width: 768px) 80px, (min-width: 640px) 72px, 56px"
                      quality={95}
                      loading="lazy"
                      className="object-contain"
                    />
                  </div>
                  <span className="whitespace-nowrap text-xs font-semibold text-slate-700 sm:text-sm sm:font-bold lg:text-base lg:font-extrabold">
                    {country.name}
                  </span>
                </div>
              ))}
            </div>
          ))}

        </div>
      </div>

      {/* Global CSS */}
      <style jsx global>{`
        .destination-track {
          display: flex;
          width: max-content;
          animation: destinationScroll 85s linear infinite;
          will-change: transform;
        }

        .destination-group {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          gap: 8px;
          padding: 0 8px 0 0;
        }

        .destination-track:hover,
        .destination-track:focus-within {
          animation-play-state: paused;
        }

        @keyframes destinationScroll {
          0% {
            transform: translateX(0);
          }

          100% {
            transform: translateX(-50%);
          }
        }

        @media (max-width: 640px) {
          .destination-track {
            animation-duration: 60s;
          }
        }

        @media (min-width: 640px) {
          .destination-group {
            gap: 12px;
            padding-right: 12px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .destination-track {
            animation: none;
          }
        }
      `}</style>

    </section>
  );
};

export default DestinationScroll;
