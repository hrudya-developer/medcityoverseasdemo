import Link from "next/link";

import FaqList from "@/components/seo/FaqList";
import OfficialSources from "@/components/seo/OfficialSources";
import PageSchema from "@/components/seo/PageSchema";
import QuestionAnswer from "@/components/seo/QuestionAnswer";
import QuickAnswer from "@/components/seo/QuickAnswer";
import {
    AcademyNote,
    ContactBand,
    GuideHero,
    GuideSection,
    LoadError,
    PointList,
    Prose,
    RelatedLinks,
    SourceLink,
    TableWrap,
    TextLink,
    tbodyClass,
    th,
    theadClass,
} from "@/components/landing/Guide";
import { guideMetadata } from "@/lib/guideMeta";
import { getLiveSlugs, getUndergraduateByCountry } from "@/lib/landingData";
import { BadgeCheck, BookOpenCheck, BriefcaseBusiness, Compass, FileCheck2, GraduationCap, HandHeart, HeartPulse, House, Plane } from "lucide-react";

/*
 * Study abroad after Class 12 (plus two) for Kerala students and
 * parents: degree routes by country, German vocational routes, the
 * documents and timeline, and the undergraduate courses we list (from
 * the database). Rules come from DAAD, GOV.UK, a UK and an Irish
 * university, Study Australia and Make it in Germany, checked on
 * UPDATED. No cost figures.
 */

const PATH = "/study-abroad-after-12th";
const UPDATED = "2026-10-24";
const TITLE = "Study Abroad After 12th from Kerala";
const DESCRIPTION =
    "Study abroad after 12th from Kerala: degree routes in the UK, Ireland, Australia and Germany, Ausbildung and other routes, documents, timeline and tests.";
const GUIDE_SECTION_SURFACE =
    "!my-8 !max-w-6xl rounded-[1.75rem] border border-slate-200/70 bg-white/90 py-6 shadow-[0_16px_50px_rgba(15,23,42,0.06)] ring-1 ring-white/80 transition-shadow duration-300 hover:shadow-[0_20px_60px_rgba(15,23,42,0.09)] sm:py-8 lg:py-9";

const SRC = {
    studienkolleg: "https://www.daad.de/en/studying-in-germany/requirements/studienkollegs/",
    ucas: "https://www.gla.ac.uk/undergraduate/how-to-apply-for-an-undergraduate-degree/ucas",
    ucasDates: "https://www.bath.ac.uk/corporate-information/important-dates-for-undergraduate-applicants-starting-in-2027/",
    ukEnglish: "https://www.gov.uk/student-visa/knowledge-of-english",
    galway: "https://universityofgalway.ie/undergrad-admissions/faqs",
    australia: "https://www.studyaustralia.gov.au/en/plan-your-move/language-testing-organisations",
    training: "https://www.make-it-in-germany.com/en/visa-residence/types/training",
    bfd: "https://www.bundesfreiwilligendienst.de/",
};

const BREADCRUMBS = [
    { name: "Home", path: "/" },
    { name: "Destinations", path: "/destinations" },
    { name: "Study abroad after 12th", path: PATH },
];

const DEGREE_ROUTES = [
    {
        country: "United Kingdom",
        slug: "uk",
        route: "Apply for a bachelor's degree, usually through UCAS. UCAS sets the main deadlines (15 October for medicine, dentistry, veterinary courses and Oxford or Cambridge, mid January for most others), and some universities, such as Glasgow, accept international applications until 30 June.",
        english: "CEFR B2 for degree level, by test or the university's own assessment",
        source: SRC.ucas,
        label: "University of Glasgow on UCAS",
    },
    {
        country: "Ireland",
        slug: "ireland",
        route: "At the University of Galway, for example, non EU students apply directly through the International Affairs Office; check each university's own route.",
        english: "A test from the Irish visa list, such as IELTS, PTE, TOEFL or Duolingo",
        source: SRC.galway,
        label: "University of Galway",
    },
    {
        country: "Australia",
        slug: "australia",
        route: "Apply to the university for a bachelor's degree or a foundation programme, then the Student visa.",
        english: "A test on the Study Australia list, taken at a secure test centre",
        source: SRC.australia,
        label: "Study Australia",
    },
    {
        country: "Germany",
        slug: "germany",
        route: "If your Class 12 certificate is not accepted for direct entry, attend a Studienkolleg (usually 2 semesters) and pass the assessment test (Feststellungsprüfung).",
        english: "German for German taught degrees; Studienkollegs teach German up to C1",
        source: SRC.studienkolleg,
        label: "DAAD",
    },
];

export async function generateMetadata() {
    return guideMetadata({
        path: PATH,
        title: TITLE,
        description: DESCRIPTION,
        imageAlt: "Study abroad after 12th from Kerala with Medcity Study Abroad",
    });
}

export default async function AfterTwelfthPage() {
    const [{ countries: byCountry, error }, liveSlugs] = await Promise.all([getUndergraduateByCountry(), getLiveSlugs()]);
    const totalCourses = byCountry.reduce((sum, row) => sum + row.courses, 0);

    const faqs = [
        {
            question: "Which is the cheapest way to study abroad after 12th?",
            answer:
                "There is no single cheapest route, because cost depends on tuition, living costs in the city, the length of the course and what the visa asks you to show. Some routes cost less in fees: the DAAD says public Studienkollegs in Germany are generally free of charge, and Ausbildung trainees are paid by their employer. We compare real offers with you rather than quote averages.",
        },
        {
            question: "Can I study abroad after 12th without IELTS?",
            answer:
                "Sometimes. In the UK a university can assess your English itself for degree level study, Ireland and Australia accept other tests such as PTE, and German taught routes need German instead. Our study abroad without IELTS guide explains each country's rules.",
        },
        {
            question: "When should a Class 12 student start planning?",
            answer:
                "Ideally while you are in Class 11 or early in Class 12. Language tests, applications, offers, funds and the visa all take time, and some universities close applications many months before the course starts. Starting early also gives time for German if you choose Germany.",
        },
        {
            question: "Is Germany possible directly after Class 12?",
            answer:
                "Yes, through several routes. If your certificate is not accepted for direct university entry, you can attend a Studienkolleg and pass the assessment test, which the DAAD says opens studies throughout Germany. Vocational training (Ausbildung) is another route, with a training contract and German for the visa.",
        },
    ];

    return (
        <div className="bg-slate-50">
            <PageSchema
                path={PATH}
                type="Article"
                headline={TITLE}
                name={`${TITLE} | Medcity Study Abroad`}
                description={DESCRIPTION}
                dateModified={UPDATED}
                image="/og-images/default.webp"
                breadcrumbs={BREADCRUMBS}
                about={{ "@type": "Thing", name: "Undergraduate study abroad for Indian students after Class 12" }}
                faqs={faqs}
            />

            <div
                className="
                    [&>section>div:nth-child(2)]:!mx-auto
                    [&>section>div:nth-child(2)]:!max-w-9xl
                    [&>section>div:nth-child(2)]:!w-full
                    [&>section>div:nth-child(2)]:!text-center
                    [&>section>div:nth-child(2)>nav>ol]:!justify-center
                    [&>section>div:nth-child(2)>h1]:!mx-auto
                    [&>section>div:nth-child(2)>p]:!mx-auto
                    [&>section>div:nth-child(2)>div]:!justify-center
                    flex w-full flex-col items-stretch
                "
            >
                <GuideHero
                    eyebrow="After plus two"
                    title={TITLE}
                    breadcrumbs={BREADCRUMBS}
                    intro="Study abroad after 12th opens two kinds of route for Kerala students: a bachelor's degree, or paid vocational training in Germany. This guide sets out how each country admits Class 12 students, which English or German you need, the documents to gather and when to start, written for students and parents together."
                />
            </div>

            <div className="relative isolate space-y-6 bg-gradient-to-b from-slate-50 via-white to-rose-50/30 py-10 sm:space-y-8 sm:py-14 lg:py-16">
                <QuickAnswer updated={UPDATED}>
                    After Class 12 you can apply for a bachelor&apos;s degree in the UK, Ireland or Australia, or go to Germany through a Studienkolleg (usually 2 semesters, then an assessment test) or Ausbildung. You need English (or German for Germany), your marksheets, a passport and proof of funds for the visa. Start planning in Class 11 or early Class 12.
                </QuickAnswer>

                <QuestionAnswer
                    eyebrow="Choosing a route"
                    question="Which country is best to study after 12th for Indian students?"
                    answer="The best country depends on your marks, budget, subject and language. English speaking countries suit students who want a degree in English straight away. Germany suits students willing to learn German, through a Studienkolleg for university or Ausbildung for paid training. Compare entry rules, course length and living costs before you decide."
                    className="!py-4 sm:!py-5 lg:!py-6"
                />

                <GuideSection title="Degree routes by country" intro="How each country admits Class 12 students from India, from official and university sources checked on 24 October 2026." className={GUIDE_SECTION_SURFACE}>
                    <TableWrap minWidth={760}>
                       <thead className={`${theadClass} bg-darkPrimary! text-white!`}>
                            <tr>
                                <th scope="col" className={th}>Country</th>
                                <th scope="col" className={th}>How to apply after Class 12</th>
                                <th scope="col" className={th}>Language</th>
                                <th scope="col" className={th}>Source</th>
                            </tr>
                        </thead>
                        <tbody className={tbodyClass}>
                            {DEGREE_ROUTES.map((row) => (
                                <tr key={row.country}>
                                    <th scope="row" className={`${th} font-bold text-slate-900`}>
                                        {liveSlugs.has(row.slug) ? (
                                            <Link href={`/study-in-${row.slug}`} className="hover:text-primary hover:underline">
                                                {row.country}
                                            </Link>
                                        ) : (
                                            row.country
                                        )}
                                    </th>
                                    <td className={th}>{row.route}</td>
                                    <td className={th}>{row.english}</td>
                                    <td className={th}>
                                        <SourceLink href={row.source}>{row.label}</SourceLink>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </TableWrap>
                    <Prose>
                        <p>
                            For Germany, read our pages on <TextLink href="/study-in-germany/studienkollegs">Studienkollegs</TextLink> and{" "}
                            <TextLink href="/study-in-germany/bachelor-s">bachelor&apos;s degrees in Germany</TextLink>.
                        </p>
                    </Prose>
                </GuideSection>

                <GuideSection title="Undergraduate courses we list" intro="Bachelor's, diploma and foundation courses from our course records, counted by country." className={GUIDE_SECTION_SURFACE}>
                    {byCountry.length ? (
                        <TableWrap minWidth={520}>
                            <thead className={`${theadClass} bg-darkPrimary! text-white!`}>
                                <tr>
                                    <th scope="col" className={th}>Country</th>
                                    <th scope="col" className={th}>Courses</th>
                                    <th scope="col" className={th}>Universities</th>
                                    <th scope="col" className={th}>Levels recorded</th>
                                </tr>
                            </thead>
                            <tbody className={tbodyClass}>
                                {byCountry.map((row) => (
                                    <tr key={row.id}>
                                        <th scope="row" className={`${th} font-bold text-slate-900`}>
                                            {liveSlugs.has(row.slug) ? (
                                                <Link href={`/universities-in-${row.slug}`} className="hover:text-primary hover:underline">
                                                    {row.country}
                                                </Link>
                                            ) : (
                                                row.country
                                            )}
                                        </th>
                                        <td className={th}>{row.courses}</td>
                                        <td className={th}>{row.universities}</td>
                                        <td className={th}>{row.levels.join(", ") || "Not recorded"}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </TableWrap>
                    ) : error ? (
                        <LoadError />
                    ) : (
                        <Prose>
                            <p>Our undergraduate course list is being updated. Ask a counsellor for current options.</p>
                        </Prose>
                    )}
                    <Prose>
                        <p>
                            {totalCourses > 0 ? `That is ${totalCourses} undergraduate ${totalCourses === 1 ? "course" : "courses"} in total. ` : ""}
                            Search <TextLink href="/courses">all courses</TextLink> or see <TextLink href="/popular-courses">popular courses</TextLink>.
                        </p>
                    </Prose>
                </GuideSection>

             <GuideSection title="Vocational routes in Germany after Class 12" className={GUIDE_SECTION_SURFACE}>
    <div className="relative overflow-hidden rounded-3xl mt-7 border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-primary/[0.035] p-5 shadow-sm sm:p-7 lg:p-8">

        {/* Decorative background */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/[0.05] blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-52 w-52 rounded-full bg-slate-200/50 blur-3xl" />

        {/* Intro */}
        <div className="relative mb-8">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/[0.05] px-3 py-1.5 text-xs font-bold tracking-wider text-primary">
                <span className="h-2 w-2 rounded-full bg-primary" />
                CAREER PATHWAYS
            </div>

            <p className="max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                Explore different vocational and practical opportunities
                in Germany after Class 12, from paid training to
                volunteering and cultural exchange.
            </p>
        </div>

        {/* Vocational route cards */}
       {/* Vocational route cards */}
<div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2">

    {[
        {
            number: "01",
            tag: "Vocational training",
            title: "Ausbildung",
            text: "vocational training with a training contract and pay from the employer. The visa usually needs German at B1; a side job of up to 20 hours a week is allowed if it is independent of the training.",
            icon: BriefcaseBusiness,
            card: "border-rose-100 bg-rose-50/70 hover:border-rose-200",
            iconStyle: "bg-rose-100 text-rose-700 group-hover:bg-rose-600 group-hover:text-white",
            tagStyle: "bg-rose-100/80 text-rose-700",
            accent: "from-rose-400/70 via-rose-200/50",
            numberStyle: "text-rose-200 group-hover:text-rose-300",
            bottom: "bg-rose-200 group-hover:bg-rose-400",
        },
        {
            number: "02",
            tag: "Healthcare career",
            title: "Nursing Ausbildung",
            text: "3 years of paid nursing training leading to the German nursing title.",
            icon: HeartPulse,
            card: "border-sky-100 bg-sky-50/70 hover:border-sky-200",
            iconStyle: "bg-sky-100 text-sky-700 group-hover:bg-sky-600 group-hover:text-white",
            tagStyle: "bg-sky-100/80 text-sky-700",
            accent: "from-sky-400/70 via-sky-200/50",
            numberStyle: "text-sky-200 group-hover:text-sky-300",
            bottom: "bg-sky-200 group-hover:bg-sky-400",
        },
        {
            number: "03",
            tag: "Voluntary programme",
            title: "FSJ or BFD",
            text: "voluntary service in Germany; the federal volunteer service site sets out who can take part and how.",
            icon: HandHeart,
            card: "border-amber-100 bg-amber-50/70 hover:border-amber-200",
            iconStyle: "bg-amber-100 text-amber-700 group-hover:bg-amber-600 group-hover:text-white",
            tagStyle: "bg-amber-100/80 text-amber-700",
            accent: "from-amber-400/70 via-amber-200/50",
            numberStyle: "text-amber-200 group-hover:text-amber-300",
            bottom: "bg-amber-200 group-hover:bg-amber-400",
        },
        {
            number: "04",
            tag: "Cultural exchange",
            title: "Au Pair",
            text: "living with a German host family and helping with childcare while you learn German.",
            icon: House,
            card: "border-violet-100 bg-violet-50/70 hover:border-violet-200",
            iconStyle: "bg-violet-100 text-violet-700 group-hover:bg-violet-600 group-hover:text-white",
            tagStyle: "bg-violet-100/80 text-violet-700",
            accent: "from-violet-400/70 via-violet-200/50",
            numberStyle: "text-violet-200 group-hover:text-violet-300",
            bottom: "bg-violet-200 group-hover:bg-violet-400",
        },
    ].map((item) => {
        const Icon = item.icon;

        return (
            <div
                key={item.number}
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6 ${item.card}`}
            >
                {/* Top accent */}
                <div className={`absolute left-0 top-0 h-1 w-full bg-gradient-to-r ${item.accent} to-transparent`} />

                {/* Header */}
                <div className="mb-5 flex items-start justify-between">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 ${item.iconStyle}`}>
                        <Icon size={24} strokeWidth={1.8} />
                    </div>

                    <span className={`text-2xl font-black tracking-tight transition-colors ${item.numberStyle}`}>
                        {item.number}
                    </span>
                </div>

                {/* Category */}
                <div className="mb-3">
                    <span className={`inline-flex rounded-lg px-3 py-1 text-xs font-semibold ${item.tagStyle}`}>
                        {item.tag}
                    </span>
                </div>

                {/* Content */}
                <h3 className="mb-3 text-xl font-bold text-slate-900 sm:text-2xl">
                    {item.title}
                </h3>

                <p className="text-sm leading-7 text-slate-700">
                    {item.text}
                </p>

                {/* Bottom accent */}
                <div className="mt-auto pt-6">
                    <div className={`h-px w-12 transition-all duration-300 group-hover:w-20 ${item.bottom}`} />
                </div>
            </div>
        );
    })}
</div>

        {/* Related guides and official resources */}
        <div className="relative mt-8 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 sm:p-6">
            <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <BookOpenCheck size={21} />
                </div>

                <div className="min-w-0 flex-1">
                    <h3 className="mb-3 text-base font-bold text-slate-900 sm:text-lg">
                        Explore programmes & official information
                    </h3>

                    <Prose>
                        <p>
                            Read{" "}
                            <TextLink href="/study-in-germany/ausbildung">
                                Ausbildung in Germany
                            </TextLink>
                            ,{" "}
                            <TextLink href="/study-in-germany/nursing-ausbildung">
                                nursing Ausbildung
                            </TextLink>{" "}
                            and{" "}
                            <TextLink href="/study-in-germany/au-pair">
                                Au Pair in Germany
                            </TextLink>.
                            Rules for the training visa are on{" "}
                            <SourceLink href={SRC.training}>
                                Make it in Germany
                            </SourceLink>{" "}
                            and the volunteer service on{" "}
                            <SourceLink href={SRC.bfd}>
                                bundesfreiwilligendienst.de
                            </SourceLink>.
                        </p>
                    </Prose>
                </div>
            </div>
        </div>
    </div>
</GuideSection>

        <GuideSection title="Documents and timeline for Class 12 students" className={GUIDE_SECTION_SURFACE}>
    <div className="relative overflow-hidden rounded-3xl mt-6 border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-primary/[0.035] p-5 shadow-sm sm:p-7 lg:p-8">

        {/* Decorative background */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/[0.05] blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-52 w-52 rounded-full bg-slate-200/50 blur-3xl" />

        {/* Header */}
        <div className="relative mb-8">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/[0.05] px-3 py-1.5 text-xs font-bold tracking-wider text-primary">
                <span className="h-2 w-2 rounded-full bg-primary" />
                YOUR STUDY ABROAD ROADMAP
            </div>

            <p className="max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                Planning early can make your overseas education journey
                smoother. Follow these key stages to stay prepared from
                Class 11 through departure.
            </p>
        </div>

        {/* Timeline Cards */}
        <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

            {[
                {
                    number: "01",
                    period: "Class 11 / Early Class 12",
                    title: "Start planning early",
                    text: "choose countries and courses with a counsellor, and start English or German classes.",
                    icon: Compass,
                },
                {
                    number: "02",
                    period: "During Class 12",
                    title: "Prepare your essentials",
                    text: "take your English test (or reach the German level you need), get a passport and prepare a statement of purpose and references.",
                    icon: FileCheck2,
                },
                {
                    number: "03",
                    period: "Application stage",
                    title: "Apply to universities",
                    text: "apply with your Class 10 marksheet, predicted or final Class 12 marks and your test results. Some offers are conditional on final marks.",
                    icon: GraduationCap,
                },
                {
                    number: "04",
                    period: "After Class 12 results",
                    title: "Confirm your admission",
                    text: "send final marksheets, accept your offer, arrange funds and apply for the visa.",
                    icon: BadgeCheck,
                },
                {
                    number: "05",
                    period: "Before departure",
                    title: "Get ready to travel",
                    text: "book housing, arrange health insurance where required and attend a pre-departure session.",
                    icon: Plane,
                },
            ].map((item, index) => {
                const Icon = item.icon;

                return (
                    <div
                        key={item.number}
                        className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-xl hover:shadow-primary/[0.04] sm:p-6 ${
                            index === 4 ? "sm:col-span-2 xl:col-span-1" : ""
                        }`}
                    >
                        {/* Top accent */}
                        <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-primary/70 via-primary/20 to-transparent" />

                        {/* Card header */}
                        <div className="mb-5 flex items-start justify-between gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/[0.07] text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                                <Icon size={22} strokeWidth={1.8} />
                            </div>

                            <span className="text-2xl font-black tracking-tight text-slate-200 transition-colors group-hover:text-primary/20">
                                {item.number}
                            </span>
                        </div>

                        {/* Timeline label */}
                        <div className="mb-3">
                            <span className="inline-flex rounded-lg bg-primary/[0.05] px-3 py-1 text-xs font-semibold text-primary">
                                {item.period}
                            </span>
                        </div>

                        {/* Card content */}
                        <h3 className="mb-3 text-lg font-bold leading-snug text-slate-900 sm:text-xl">
                            {item.title}
                        </h3>

                        <p className="text-sm leading-7 text-slate-600">
                            {item.text}
                        </p>

                        {/* Bottom decorative line */}
                        <div className="mt-auto pt-6">
                            <div className="h-px w-12 bg-primary/20 transition-all duration-300 group-hover:w-20 group-hover:bg-primary/50" />
                        </div>
                    </div>
                );
            })}
        </div>

        {/* Related guides */}
        <div className="relative mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/80 p-5 sm:p-6">
            <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <BookOpenCheck size={21} />
                </div>

                <div className="min-w-0 flex-1">
                    <h3 className="mb-3 text-base font-bold text-slate-900 sm:text-lg">
                        Helpful guides for your next step
                    </h3>

                    <Prose>
                        <p>
                            The visa steps differ by country; see{" "}
                            <TextLink href="/student-visa-guidance">
                                student visa guidance
                            </TextLink>.
                            {" "}If you are worried about IELTS, read{" "}
                            <TextLink href="/study-abroad-without-ielts">
                                study abroad without IELTS
                            </TextLink>.
                        </p>
                    </Prose>
                </div>
            </div>
        </div>
    </div>
</GuideSection>

                <GuideSection title="English and German preparation" className={GUIDE_SECTION_SURFACE}>
                    <Prose>
                        <p>
                            For UK degree level study, <SourceLink href={SRC.ukEnglish}>GOV.UK</SourceLink> asks for English equal to CEFR B2. For Germany, German taught degrees and Ausbildung need German, and the{" "}
                            <SourceLink href={SRC.studienkolleg}>DAAD</SourceLink> notes that Studienkollegs teach German up to C1.
                        </p>
                    </Prose>
                    <AcademyNote subjects="IELTS, PTE and German" />
                </GuideSection>

                <FaqList path={PATH} faqs={faqs} schema={false} title="Study abroad after 12th: frequently asked questions" />

                <OfficialSources
                    links={[
                        ...DEGREE_ROUTES.map((row) => ({ label: `${row.label} (${row.country})`, href: row.source, note: "How students apply after school." })),
                        { label: "University of Bath: UCAS dates for 2027 entry", href: SRC.ucasDates, note: "The 15 October and January UCAS deadlines." },
                        { label: "GOV.UK: knowledge of English", href: SRC.ukEnglish, note: "The English level for UK degree study." },
                        { label: "Make it in Germany: training visa", href: SRC.training, note: "The visa for vocational training." },
                    ]}
                    intro="Admission and visa rules change. These are the official pages behind this guide, checked on 24 October 2026."
                    className="!my-0 !pb-10"
                />

                <RelatedLinks
                    links={[
                        { href: "/destinations", title: "All study destinations", text: "Country guides with universities and courses." },
                        { href: "/study-abroad-for-nurses", title: "Study abroad for nurses", text: "Nursing degrees, training and registration abroad." },
                        { href: "/scholarships-for-indian-students", title: "Scholarships for Indian students", text: "University and government scholarships." },
                        { href: "/study-in-germany", title: "Study in Germany", text: "All our Germany programmes." },
                    ]}
                    className="!my-5 rounded-[2rem] border border-rose-100/80 bg-gradient-to-br from-white via-rose-50/70 to-sky-50/60 !px-5 !py-8 shadow-[0_20px_60px_rgba(15,23,42,0.06)] ring-1 ring-white/80 sm:!px-8 sm:!py-10"
                />

                <ContactBand />
            </div>
        </div>
    );
}
