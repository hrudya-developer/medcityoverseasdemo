import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const familyLinks = [
    {
        name: "Medcity LMS",
        description: "Learning and training resources",
        href: "https://medcitylms.com/",
        logo: "/assets/Medcity-lms-logo.webp",
        logoWidth: 1200,
        logoHeight: 238,
    },
    {
        name: "Medcity Academy",
        description: "Language and professional courses",
        href: "https://medcityacademy.com/",
        logo: "/assets/Medcity-Academy-Logo.png",
        logoWidth: 350,
        logoHeight: 100,
    },
];

export default function FooterFamilyLinks() {
    return (
        <section
            aria-labelledby="footer-family-heading"
            className="relative z-10 border-t border-white/[0.08]"
        >
            <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-12 lg:px-10 2xl:px-12">
                <div className="mb-6 text-center sm:mb-7">
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#ed7196]">
                        The Medcity family
                    </p>
                    <h3
                        id="footer-family-heading"
                        className="mt-2 text-xl font-bold tracking-tight text-white sm:text-2xl"
                    >
                        More from Medcity
                    </h3>
                    <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-white/55">
                        Explore more learning opportunities across our family of
                        websites.
                    </p>
                </div>

                <ul className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
                    {familyLinks.map((item) => (
                        <li key={item.href}>
                            <a
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${item.name}, opens in a new tab`}
                                className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.045] p-4 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ed7196] lg:flex-row lg:gap-4 lg:text-left"
                            >
                                <span className="flex h-16 w-28 shrink-0 items-center justify-center rounded-xl bg-white p-2">
                                    <Image
                                        src={item.logo}
                                        alt=""
                                        width={item.logoWidth}
                                        height={item.logoHeight}
                                        sizes="112px"
                                        className="max-h-full w-full object-contain"
                                    />
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="block font-semibold text-white">
                                        {item.name}
                                    </span>
                                    <span className="mt-1 block text-xs leading-5 text-white/55">
                                        {item.description}
                                    </span>
                                </span>
                                <ArrowUpRight
                                    aria-hidden="true"
                                    size={18}
                                    className="shrink-0 text-white/45 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                                />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
