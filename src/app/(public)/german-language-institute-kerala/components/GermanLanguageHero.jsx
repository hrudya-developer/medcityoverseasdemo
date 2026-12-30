import Image from "next/image";
import Link from "next/link";
import {
    BookOpen,
    Check,
    GraduationCap,
    Languages,
    MapPin,
    MessageCircle,
    Plane,
} from "lucide-react";

import {
    CONTACT_PHONE_DISPLAY,
    CONTACT_WHATSAPP,
} from "@/lib/seoSchema";

import { LEVELS } from "../data";
import { PageCTA } from "./GermanLanguageShared";

const IMAGE = "/assets/study-in-germany.webp";
const TITLE = "German Language Courses in Kerala";

const HERO_POINTS = [
    { icon: GraduationCap, title: "Structured levels", text: "A clear progression based on CEFR stages." },
    { icon: Plane, title: "Germany-focused", text: "Language practice connected to real goals." },
    { icon: MapPin, title: "Flexible formats", text: "Ask about online or classroom options." },
];

const HIGHLIGHTS = ["A1 to B2 levels", "Online or classroom", "Goethe · TELC · ÖSD practice"];

export default function GermanLanguageHero() {
    return (
        <section
            aria-labelledby="german-language-hero-title"
            className="relative isolate overflow-hidden bg-gradient-to-br from-rose-50 via-white to-sky-50"
        >
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(to_right,rgba(99,26,51,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,26,51,0.045)_1px,transparent_1px)] [background-size:40px_40px]"
            />
            <div
                aria-hidden="true"
                className="absolute -left-40 top-28 -z-10 size-80 rounded-full bg-primary/10 blur-3xl sm:size-[28rem]"
            />
            <div
                aria-hidden="true"
                className="absolute -right-40 top-1/3 -z-10 size-80 rounded-full bg-secondary/10 blur-3xl sm:size-[28rem]"
            />

            <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-6 sm:px-6 sm:pb-20 sm:pt-8 lg:px-8 lg:pb-24 lg:pt-10">
                <nav aria-label="Breadcrumb" className="mb-6 text-xs text-slate-500 sm:mb-8 sm:text-sm">
                    <ol className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                        <li>
                            <Link href="/" className="transition hover:text-primary">
                                Home
                            </Link>
                        </li>
                        <li aria-hidden="true" className="text-slate-300">/</li>
                        <li aria-current="page" className="font-semibold text-slate-700">
                            {TITLE}
                        </li>
                    </ol>
                </nav>

                <div className="grid items-center gap-9 sm:gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
                    <div className="min-w-0 text-center lg:text-left">
                        <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-primary/15 bg-white/85 px-3 py-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-primary shadow-sm backdrop-blur sm:px-4 sm:text-xs sm:tracking-[0.15em]">
                            <Languages size={15} aria-hidden="true" />
                            Language preparation for Germany
                        </span>
                        <h1
                            id="german-language-hero-title"
                            className="mt-5 max-w-3xl font-nunito text-3xl sm:text-4xl font-black leading-[1.06] tracking-tight text-slate-950 sm:mt-6 lg:text-5xl"
                        >
                            Learn German in Kerala for your{" "}
                            <span className="bg-gradient-to-r from-primary via-[#92305e] to-secondary bg-clip-text text-transparent">
                                next chapter
                            </span>
                        </h1>
                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:mt-5 sm:text-lg sm:leading-8 lg:mx-0">
                            Build German skills step by step, from beginner foundations to more
                            independent communication. Explore course levels, learning formats and
                            exam practice for your plans to study, train or work in Germany.
                        </p>

                        <div className="mt-5 flex flex-wrap justify-center gap-2 sm:mt-6 lg:justify-start">
                            {HIGHLIGHTS.map((item) => (
                                <span
                                    key={item}
                                    className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-2.5 py-2 text-[11px] font-bold leading-tight text-slate-700 shadow-sm sm:gap-2 sm:px-3 sm:text-sm"
                                >
                                    <Check size={14} className="shrink-0 text-secondary" aria-hidden="true" />
                                    {item}
                                </span>
                            ))}
                        </div>

                        <div className="mt-7 flex flex-col items-center justify-center gap-3 min-[480px]:flex-row min-[480px]:flex-wrap sm:mt-8 lg:justify-start">
                            <PageCTA href="#course-levels" icon={BookOpen} className="w-full min-[480px]:w-auto">
                                Explore course levels
                            </PageCTA>
                            <a
                                href={CONTACT_WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Ask Medcity Study Abroad about German courses on WhatsApp at ${CONTACT_PHONE_DISPLAY}`}
                                className="inline-flex h-14 min-h-14 w-full max-w-full items-center justify-center gap-2.5 rounded-2xl border border-white/20 bg-darkPrimary px-4 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(99,26,51,0.2)] ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:bg-primary hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkPrimary focus-visible:ring-offset-2 min-[480px]:w-auto sm:px-5"
                            >
                                <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-white/15">
                                    <MessageCircle size={17} aria-hidden="true" />
                                </span>
                                Ask about German classes
                            </a>
                        </div>

                        <p className="mx-auto mt-4 max-w-xl text-xs leading-5 text-slate-500 lg:mx-0">
                            Current batch dates, formats and locations may vary. Ask the team for
                            the latest availability.
                        </p>
                    </div>

                    <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
                        <div
                            aria-hidden="true"
                            className="absolute -inset-2 rotate-3 rounded-[2rem] bg-gradient-to-br from-primary/20 via-white/50 to-secondary/20 sm:-inset-3 sm:rounded-[2.5rem]"
                        />
                        <div className="relative overflow-hidden rounded-[1.6rem] border-4 border-white bg-slate-200 shadow-[0_28px_70px_rgba(15,23,42,0.2)] sm:rounded-[2rem] sm:border-[6px]">
                            <div className="relative aspect-[4/3]">
                                <Image
                                    src={IMAGE}
                                    alt="German flag outside the Reichstag building in Berlin"
                                    fill
                                    priority
                                    sizes="(max-width: 479px) 92vw, (max-width: 1023px) 80vw, 520px"
                                    className="object-cover"
                                />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-transparent" />
                            <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/25 bg-slate-950/45 p-3 text-white shadow-xl backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:p-5">
                                <div className="flex items-end justify-between gap-2">
                                    <div className="min-w-0">
                                        <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-logoYellow sm:text-xs sm:tracking-[0.16em]">
                                            A guided learning path
                                        </p>
                                        <p className="mt-1 text-sm font-extrabold leading-tight sm:text-lg">
                                            Progress from A1 to B2
                                        </p>
                                    </div>
                                    <span className="hidden shrink-0 text-xs font-bold text-white/80 sm:block">
                                        Learn at your pace
                                    </span>
                                </div>
                                <div className="mt-3 grid grid-cols-4 gap-2 sm:mt-4 sm:gap-3">
                                    {LEVELS.map((item) => (
                                        <span
                                            key={item.level}
                                            className={`flex h-9 items-center justify-center rounded-lg text-xs font-black shadow-sm sm:h-11 sm:rounded-xl sm:text-sm ${item.badge}`}
                                        >
                                            {item.level}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-9 grid gap-3 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
                    {HERO_POINTS.map(({ icon: Icon, title, text }) => (
                        <div
                            key={title}
                            className="flex min-w-0 flex-col items-center gap-3 rounded-2xl border border-white/90 bg-white/80 p-4 text-center shadow-[0_8px_24px_rgba(15,23,42,0.05)] backdrop-blur sm:p-5 lg:flex-row lg:items-start lg:text-left"
                        >
                            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/[0.08] text-primary">
                                <Icon size={19} aria-hidden="true" />
                            </span>
                            <span>
                                <span className="block font-extrabold text-slate-900">{title}</span>
                                <span className="mt-1 block text-sm leading-5 text-slate-600">{text}</span>
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
