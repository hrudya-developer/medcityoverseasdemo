import Image from "next/image";
import Link from "next/link";
import {
    BookOpen,
    Check,
    ChevronDown,
    CircleHelp,
    Compass,
    FileCheck,
    GraduationCap,
    HeartPulse,
    House,
    MapPin,
    MessageCircle,
    Plane,
    Phone,
    ShieldCheck,
    Sparkles,
    Wallet,
} from "lucide-react";

import PageSchema from "@/components/seo/PageSchema";
import { guideMetadata } from "@/lib/guideMeta";
import { CONTACT_PHONE, CONTACT_PHONE_DISPLAY, CONTACT_WHATSAPP } from "@/lib/seoSchema";

const PATH = "/parent-information-centre";
const TITLE = "Parent Information Centre";
const DESCRIPTION =
    "A practical guide for parents supporting a student who plans to study abroad, with guidance on choosing a study path, wellbeing, finances and pre-departure preparation.";
const UPDATED = "2026-12-04";
const HERO_IMAGE = "/assets/study-abroad-student.webp";
const SEO_KEYWORDS = [
    "parent information centre",
    "parent guide to studying abroad",
    "student safety and wellbeing abroad",
    "study abroad financial planning",
    "pre-departure guide for international students",
    "study abroad FAQs for parents",
];
const HERO_PHOTOS = [
    {
        src: "/assets/about-medcity-study-abroad-student.webp",
        className: "left-[6%] top-[6%] aspect-square w-[41%]",
        objectClass: "object-center",
    },
    {
        src: "/assets/placement-assistance-candidate.webp",
        className: "left-[53%] top-[6%] aspect-square w-[41%]",
        objectClass: "object-center",
    },
    {
        src: "/assets/counselling.webp",
        className: "left-[6%] top-[53%] aspect-square w-[41%]",
        objectClass: "object-center",
    },
    {
        src: HERO_IMAGE,
        className: "left-[53%] top-[53%] aspect-square w-[41%]",
        objectClass: "object-right",
    },
];
const BREADCRUMBS = [
    { name: "Home", path: "/" },
    { name: TITLE, path: PATH },
];

const GUIDE_NAV = [
    ["parents-guide", "Parent's guide"],
    ["safety-wellbeing", "Safety & wellbeing"],
    ["financial-planning", "Financial planning"],
    ["pre-departure", "Pre-departure"],
    ["parent-faq", "FAQs"],
];
const GUIDE_NAV_COLORS = [
    "bg-rose-50 text-rose-700 ring-rose-100 group-hover:bg-rose-500",
    "bg-violet-50 text-violet-700 ring-violet-100 group-hover:bg-violet-500",
    "bg-sky-50 text-sky-700 ring-sky-100 group-hover:bg-sky-500",
    "bg-amber-50 text-amber-700 ring-amber-100 group-hover:bg-amber-500",
    "bg-emerald-50 text-emerald-700 ring-emerald-100 group-hover:bg-emerald-500",
];
const GUIDE_NAV_BOX_COLORS = [
    "border-rose-200 bg-gradient-to-br from-rose-50 to-white hover:from-rose-100 hover:to-rose-50",
    "border-violet-200 bg-gradient-to-br from-violet-50 to-white hover:from-violet-100 hover:to-violet-50",
    "border-sky-200 bg-gradient-to-br from-sky-50 to-white hover:from-sky-100 hover:to-sky-50",
    "border-amber-200 bg-gradient-to-br from-amber-50 to-white hover:from-amber-100 hover:to-amber-50",
    "border-emerald-200 bg-gradient-to-br from-emerald-50 to-white hover:from-emerald-100 hover:to-emerald-50",
];

const PARENT_GUIDE = [
    {
        icon: Compass,
        title: "Begin with their goals",
        text: "Discuss your student's interests, qualifications, preferred learning environment and longer-term plans before narrowing down countries or courses.",
    },
    {
        icon: BookOpen,
        title: "Compare the whole option",
        text: "Review course content, entry requirements, recognition, location, support services and total costs using information from institutions and official sources.",
    },
    {
        icon: FileCheck,
        title: "Plan the process in stages",
        text: "Work through research, applications, admission decisions, visa requirements and departure preparation in order. Deadlines differ between institutions and countries.",
    },
    {
        icon: Check,
        title: "Keep your student involved",
        text: "Create a shared checklist, while encouraging your student to contact institutions directly, keep their own records and understand each decision before committing.",
    },
];

const SAFETY_GUIDE = [
    {
        icon: House,
        title: "Verify accommodation",
        text: "Check the provider, location, contract, costs and payment details through verified channels before booking or paying a deposit.",
    },
    {
        icon: ShieldCheck,
        title: "Know who can help",
        text: "Save the institution's international student, student welfare, accommodation and campus security contacts, including after-hours details.",
    },
    {
        icon: HeartPulse,
        title: "Make wellbeing part of the plan",
        text: "Check healthcare and insurance arrangements. Encourage your student to use campus wellbeing services and seek help early if they feel overwhelmed.",
    },
    {
        icon: MapPin,
        title: "Stay connected, not intrusive",
        text: "Agree on a regular check-in routine that works across time zones, share arrival details and keep key emergency contacts accessible.",
    },
];

const BUDGET_ITEMS = [
    {
        icon: BookOpen,
        title: "Study costs",
        text: "Tuition, deposits, compulsory fees and study materials.",
    },
    {
        icon: House,
        title: "Living costs",
        text: "Rent, utilities, food, transport and initial setup.",
    },
    {
        icon: FileCheck,
        title: "Travel & requirements",
        text: "Visa, applications, insurance, flights and health needs.",
    },
    {
        icon: Wallet,
        title: "Funding & backup",
        text: "Loan terms, scholarship conditions and emergency funds.",
    },
];

const DEPARTURE_STEPS = [
    {
        title: "Confirm the essentials",
        text: "Check final admission details, travel permission, accommodation, insurance and flight arrangements.",
    },
    {
        title: "Keep documents close",
        text: "Have the passport, admission documents, visa details and important contacts accessible during travel. Store secure copies separately.",
    },
    {
        title: "Prepare for daily life",
        text: "Review guidance on prescriptions, local weather, money, mobile service and transport before arrival.",
    },
    {
        title: "Plan the first arrival",
        text: "Share the itinerary, confirm how the student will reach their accommodation and save the institution's arrival information.",
    },
];

const FAQS = [
    {
        question: "How can parents support a student without taking over?",
        answer:
            "Help your student compare options, ask questions and plan a realistic budget. Encourage them to lead communication with institutions and keep copies of important documents. Admissions, visa and financial requirements should always be confirmed with the institution or official authority.",
    },
    {
        question: "How much should our family budget for studying abroad?",
        answer:
            "Costs vary by country, institution, course length and lifestyle. Add tuition and compulsory fees, accommodation, everyday living costs, insurance, visa and application charges, travel, and initial setup expenses. Use current figures from the institution and official government sources, and include a contingency for unexpected costs.",
    },
    {
        question: "Can a consultant or institution guarantee a student visa?",
        answer:
            "No. Only the relevant government authority decides whether to issue a visa or permit. Families can help the student understand the current official requirements and prepare complete, accurate documents, but no one can guarantee the decision.",
    },
    {
        question: "How can we check whether accommodation is suitable?",
        answer:
            "Start with accommodation options recommended or recognised by the institution. Confirm the provider, address, contract, costs, cancellation terms and payment instructions through verified contact details before paying a deposit.",
    },
    {
        question: "What should we do if our student needs help after arrival?",
        answer:
            "Keep the institution's international student support, accommodation contact and local emergency details somewhere accessible. For an immediate emergency, follow local emergency procedures. Contact the relevant embassy or consulate when consular assistance is appropriate.",
    },
];

const RELATED_LINKS = [
    {
        href: "/destinations",
        icon: Compass,
        title: "Compare destinations",
        text: "Explore countries and study options.",
    },
    {
        href: "/student-visa-guidance",
        icon: ShieldCheck,
        title: "Understand student visas",
        text: "Review guidance and official requirements.",
    },
    {
        href: "/courses",
        icon: BookOpen,
        title: "Explore courses",
        text: "Start building a course shortlist.",
    },
];

export async function generateMetadata() {
    const metadata = await guideMetadata({
        path: PATH,
        title: TITLE,
        description: DESCRIPTION,
        image: HERO_IMAGE,
        imageAlt: "Student looking out at a mountain landscape",
    });

    return {
        ...metadata,
        keywords: [...new Set([...SEO_KEYWORDS, ...[].concat(metadata.keywords ?? [])])],
        openGraph: {
            ...metadata.openGraph,
            authors: ["Medcity Overseas"],
        },
        robots: {
            ...metadata.robots,
            googleBot: {
                index: true,
                follow: true,
                "max-image-preview": "large",
                "max-snippet": -1,
                "max-video-preview": -1,
            },
        },
    };
}

function SectionHeading({ number, eyebrow, title, intro, icon: Icon, dark = false }) {
    return (
        <div className="max-w-xl">
            <div className="flex items-center gap-3">
                <span
                    className={`flex size-11 items-center justify-center rounded-2xl ${
                        dark ? "bg-white/10 text-white" : "bg-primary/[0.08] text-primary"
                    }`}
                >
                    <Icon size={20} aria-hidden="true" />
                </span>
                <span
                    className={`text-xs font-extrabold uppercase tracking-[0.18em] ${
                        dark ? "text-sky-200" : "text-secondary"
                    }`}
                >
                    {number} / {eyebrow}
                </span>
            </div>
            <h2
                className={`mt-5 text-3xl font-black leading-tight tracking-tight sm:text-4xl ${
                    dark ? "text-white" : "text-slate-950"
                }`}
            >
                {title}
            </h2>
            <p
                className={`mt-4 text-base leading-7 ${
                    dark ? "text-slate-300" : "text-slate-600"
                }`}
            >
                {intro}
            </p>
        </div>
    );
}

function CounsellorActions({
    callText = "",
    whatsappText = "",
    outline = false,
    dark = false,
    className = "",
}) {
    const callAppearance = dark
        ? "bg-logoYellow text-darkPrimary hover:brightness-95 focus-visible:ring-logoYellow focus-visible:ring-offset-secondary"
        : outline
            ? "border border-slate-200 bg-white/80 text-slate-800 hover:border-secondary/30 hover:text-secondary focus-visible:ring-secondary focus-visible:ring-offset-white"
            : "bg-primary text-white hover:bg-darkPrimary focus-visible:ring-primary focus-visible:ring-offset-white";
    const whatsappAppearance =
        "bg-primary text-white hover:bg-darkPrimary focus-visible:ring-primary focus-visible:ring-offset-white";
    const buttonClassName = "inline-flex h-14 min-h-14 max-w-full shrink-0 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold shadow-sm transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

    return (
        <div className={`flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap ${className}`}>
            {callText && (
                <a
                    href={`tel:${CONTACT_PHONE}`}
                    aria-label={`Call ${CONTACT_PHONE_DISPLAY}: ${callText}`}
                    className={`${buttonClassName} ${callAppearance}`}
                >
                    <Phone size={17} aria-hidden="true" />
                    <span className="min-w-0">{callText}</span>
                </a>
            )}
            {whatsappText && (
                <a
                    href={CONTACT_WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Message Medcity Overseas on WhatsApp at ${CONTACT_PHONE_DISPLAY}`}
                    className={`${buttonClassName} ${whatsappAppearance}`}
                >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span className="min-w-0">{whatsappText}</span>
                </a>
            )}
        </div>
    );
}

function PageCTA({ href, children, icon: Icon, variant = "primary", className = "" }) {
    const appearances = {
        primary:
            "bg-primary text-white shadow-[0_12px_28px_rgba(192,31,83,0.22)] hover:bg-darkPrimary focus-visible:ring-primary",
        darkPrimary:
            "bg-darkPrimary text-white shadow-[0_12px_28px_rgba(99,26,51,0.2)] hover:bg-primary focus-visible:ring-darkPrimary",
        secondary:
            "bg-secondary text-white shadow-[0_12px_28px_rgba(4,102,175,0.2)] hover:bg-darkPrimary focus-visible:ring-secondary",
        logoYellow:
            "bg-logoYellow text-darkPrimary shadow-[0_12px_28px_rgba(247,236,34,0.2)] hover:brightness-95 focus-visible:ring-darkPrimary",
    };
    const iconBackground =
        variant === "logoYellow" ? "bg-darkPrimary/10" : "bg-white/15";
    const borderColor =
        variant === "logoYellow" ? "border-darkPrimary/10" : "border-white/20";

    return (
        <Link
            href={href}
            className={`group inline-flex h-14 min-h-14 max-w-full items-center justify-center gap-2.5 rounded-2xl border px-4 text-sm font-extrabold shadow-sm ring-1 ring-black/5 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:px-5 ${borderColor} ${appearances[variant]} ${className}`}
        >
            <span className={`flex size-8 shrink-0 items-center justify-center rounded-xl ${iconBackground}`}>
                <Icon size={17} aria-hidden="true" />
            </span>
            <span>{children}</span>
        </Link>
    );
}

function AdviceCard({ item, index }) {
    const Icon = item.icon;
    const accents = [
        "bg-rose-50 text-primary",
        "bg-sky-50 text-secondary",
        "bg-amber-50 text-amber-700",
        "bg-violet-50 text-violet-700",
    ];

    return (
        <article className="group rounded-[1.4rem] border border-slate-200/80 bg-white p-5 shadow-[0_8px_28px_rgba(15,23,42,0.035)] transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)] sm:p-6">
            <div className="flex items-center justify-between">
                <span
                    className={`flex size-11 items-center justify-center rounded-2xl ${
                        accents[index % accents.length]
                    }`}
                >
                    <Icon size={20} aria-hidden="true" />
                </span>
                <span className="text-xs font-extrabold tracking-[0.16em] text-slate-300">
                    0{index + 1}
                </span>
            </div>
            <h3 className="mt-5 text-lg font-extrabold leading-snug text-slate-900">
                {item.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
        </article>
    );
}

function HeroPhoto({ photo }) {
    return (
        <div
            aria-hidden="true"
            className={`absolute overflow-hidden rounded-[1.35rem] border-[5px] border-white bg-slate-200 shadow-[0_16px_38px_rgba(15,23,42,0.16)] sm:rounded-[1.6rem] sm:border-[6px] ${photo.className}`}
        >
            <Image
                src={photo.src}
                alt=""
                fill
                sizes="(max-width: 640px) 140px, 240px"
                className={`object-cover ${photo.objectClass}`}
            />
        </div>
    );
}

export default function ParentInformationCentrePage() {
    return (
        <>
            <PageSchema
                path={PATH}
                type="Article"
                name={`${TITLE} | Medcity Overseas`}
                headline={TITLE}
                description={DESCRIPTION}
                dateModified={UPDATED}
                image={HERO_IMAGE}
                breadcrumbs={BREADCRUMBS}
                about={{ "@type": "Thing", name: "Parents supporting students who study abroad" }}
                faqs={FAQS}
            />

            <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_15%_40%,rgba(251,207,232,0.48),transparent_40%),radial-gradient(ellipse_at_88%_42%,rgba(186,230,253,0.58),transparent_43%),linear-gradient(115deg,#fffafa_0%,#f8fafc_48%,#eff7ff_100%)]">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.3] [background-image:linear-gradient(rgba(4,102,175,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(4,102,175,0.08)_1px,transparent_1px)] [background-size:38px_38px] [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_86%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_86%)]"
                />

                <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 sm:pb-24 lg:px-8 lg:pt-10">
                    <nav aria-label="Breadcrumb" className="text-sm text-slate-500 pb-3">
                        <ol className="flex items-center gap-2">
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

                    <div className="grid items-center gap-5 pt-0 sm:pt-0 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-stretch lg:gap-5 lg:pt-0">
                        <div className="relative isolate mx-auto flex w-full min-w-0 max-w-none flex-col justify-center overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/60 p-6 [padding-bottom:max(96px,calc(20px_+_min(20.5%,127px)))] shadow-[0_18px_48px_rgba(15,23,42,0.06)] backdrop-blur-xl sm:p-8 sm:[padding-bottom:max(112px,calc(20px_+_min(20.5%,127px)))] lg:mx-0 lg:max-w-2xl lg:pb-8">
                            <div className="relative z-10 text-center lg:text-left">
                                <div className="inline-flex items-center gap-2 rounded-full border border-white bg-white/80 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary shadow-sm shadow-slate-900/[0.04] backdrop-blur">
                                    <Sparkles size={15} aria-hidden="true" />
                                    For parents and families
                                </div>

                                <h1 className="mt-6 font-nunito text-4xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-[2.7rem] xl:text-[3.25rem]">
                                    Parent Information{" "}
                                    <span className="bg-gradient-to-r from-primary via-[#a02c74] to-secondary bg-clip-text text-transparent">
                                        Centre
                                    </span>
                                </h1>

                                <p className="mx-auto mt-5 w-full text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 lg:mx-0">
                                    A clearer plan for their next big step. Thoughtful guidance for the family behind the student, from choosing a study path to feeling ready for departure.
                                </p>

                                <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                                    <PageCTA href="#parents-guide" icon={BookOpen} variant="primary">
                                    Check the guide
                                    </PageCTA>
                                    <PageCTA href="/destinations" icon={Compass} variant="secondary">
                                        Explore destinations
                                    </PageCTA>
                                </div>

                                <div className="mt-7 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                                    <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-200/80 bg-gradient-to-r from-emerald-50 to-white px-2.5 py-2 text-xs font-extrabold text-emerald-800 shadow-[0_8px_20px_rgba(16,185,129,0.12)] sm:text-sm">
                                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                                            <Check size={14} aria-hidden="true" />
                                        </span>
                                        <span>Five practical chapters</span>
                                    </span>
                                    <span className="inline-flex max-w-full items-center rounded-full border border-sky-200/80 bg-gradient-to-r from-sky-50 to-indigo-50 px-2.5 py-2 text-center text-xs font-bold leading-5 text-sky-800 shadow-[0_8px_20px_rgba(59,130,246,0.1)] sm:text-sm">
                                        Clear steps. Better conversations.
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="relative z-10 mx-auto [margin-top:calc(-20px_-_min(26.5%,164.3px))] aspect-square w-full min-w-0 max-w-[620px] lg:order-2 lg:mt-0">
                            <div
                                aria-hidden="true"
                                className="absolute inset-[5%] rounded-[3rem] bg-gradient-to-br from-rose-100/80 via-white/80 to-sky-100/90 blur-2xl"
                            />
                            {HERO_PHOTOS.map((photo) => (
                                <HeroPhoto key={photo.src} photo={photo} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <nav
                aria-label="Parent Information Centre sections"
                className="relative z-10 mx-auto -mt-7 max-w-6xl px-4 sm:px-6 lg:px-8"
            >
                <ul className="grid grid-cols-2 gap-2 overflow-hidden rounded-2xl border border-white/10 bg-darkPrimary p-2 shadow-[0_20px_60px_rgba(15,23,42,0.22)] sm:grid-cols-3 lg:grid-cols-5">
                    {GUIDE_NAV.map(([id, label], index) => (
                        <li key={id} className="min-w-0">
                            <Link
                                href={`#${id}`}
                                className={`group flex min-h-16 min-w-0 items-center gap-2.5 rounded-xl border px-2.5 py-3 text-slate-800 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:gap-3 sm:px-3 ${GUIDE_NAV_BOX_COLORS[index]}`}
                            >
                                <span className={`flex size-7 shrink-0 items-center justify-center rounded-lg text-[0.65rem] font-black tracking-[0.08em] ring-1 ring-inset transition-colors group-hover:text-white ${GUIDE_NAV_COLORS[index]}`}>
                                    0{index + 1}
                                </span>
                                <span className="min-w-0 text-[0.7rem] font-bold leading-snug text-slate-800 transition-colors group-hover:text-slate-950 sm:text-sm">
                                    {label}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>

            <section
                id="parents-guide"
                className="scroll-mt-32 px-4 pb-16 pt-20 sm:px-6 sm:pb-20 lg:px-8 lg:pt-28"
            >
                <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
                    <div className="flex flex-col items-start">
                        <SectionHeading
                            number="01"
                            eyebrow="Start with the big picture"
                            title="Parent's Guide to Studying Abroad"
                            intro="Offer perspective, encouragement and practical support while keeping your student's goals and choices at the centre of the plan."
                            icon={Compass}
                        />
                        <PageCTA
                            href="/universities"
                            icon={GraduationCap}
                            variant="darkPrimary"
                            className="mt-8"
                        >
                            All universities
                        </PageCTA>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        {PARENT_GUIDE.map((item, index) => (
                            <AdviceCard key={item.title} item={item} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            <section
                id="safety-wellbeing"
                className="scroll-mt-32 border-y border-slate-100 bg-[#f7f9fc] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
            >
                <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
                    <div className="flex flex-col items-start">
                        <SectionHeading
                            number="02"
                            eyebrow="Confidence comes from preparation"
                            title="Student Safety & Wellbeing"
                            intro="Build a practical support plan before departure, while giving your student room to adjust and grow their independence."
                            icon={ShieldCheck}
                        />
                        <PageCTA
                            href="/student-visa-guidance"
                            icon={ShieldCheck}
                            variant="secondary"
                            className="mt-8"
                        >
                            Read visa guidance
                        </PageCTA>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        {SAFETY_GUIDE.map((item, index) => (
                            <AdviceCard key={item.title} item={item} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            <section
                id="financial-planning"
                className="scroll-mt-32 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
            >
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#111c3a] px-6 py-8 shadow-[0_28px_80px_rgba(15,23,42,0.18)] sm:rounded-[2.5rem] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-24 -top-36 size-[28rem] rounded-full bg-sky-500/20 blur-[100px]"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-36 -left-20 size-[24rem] rounded-full bg-primary/20 blur-[100px]"
                    />

                    <div className="relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
                        <div className="flex flex-col items-start">
                            <SectionHeading
                                number="03"
                                eyebrow="Plan with the full picture"
                                title="Financial Planning"
                                intro="Build a realistic budget with current figures from the institution, service providers and official government sources. Leave room for the unexpected."
                                icon={Wallet}
                                dark
                            />
                            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                                <PageCTA
                                    href="/scholarships-for-indian-students"
                                    icon={Wallet}
                                    variant="logoYellow"
                                >
                                    Explore scholarships
                                </PageCTA>
                                <PageCTA href="/courses" icon={BookOpen} variant="primary">
                                    Check all the courses
                                </PageCTA>
                            </div>
                        </div>

                        <div>
                            <div className="grid gap-3 sm:grid-cols-2">
                                {BUDGET_ITEMS.map(({ icon: Icon, title, text }) => (
                                    <article
                                        key={title}
                                        className="rounded-2xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur-sm transition hover:bg-white/[0.11]"
                                    >
                                        <span className="flex size-10 items-center justify-center rounded-xl bg-white/10 text-sky-200">
                                            <Icon size={19} aria-hidden="true" />
                                        </span>
                                        <h3 className="mt-4 font-extrabold text-white">{title}</h3>
                                        <p className="mt-1.5 text-sm leading-6 text-slate-300">{text}</p>
                                    </article>
                                ))}
                            </div>
                            <p className="mt-4 rounded-2xl border border-amber-200/15 bg-amber-100/[0.07] px-5 py-4 text-sm leading-6 text-slate-200">
                                <span className="font-bold text-amber-200">A helpful check:</span>{" "}
                                Confirm payment dates, refund policies, loan terms and transfer details. Visa funds and permitted work rules vary by destination; do not assume future part-time work will cover essential costs.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section
                id="pre-departure"
                className="scroll-mt-32 border-y border-slate-100 bg-gradient-to-b from-white to-sky-50/50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
            >
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-2xl text-center">
                        <div className="inline-flex items-center gap-2 rounded-full bg-sky-100/80 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-secondary">
                            <Plane size={15} aria-hidden="true" />
                            The final stretch
                        </div>
                        <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                            Pre-departure Guide
                        </h2>
                        <p className="mt-4 text-base leading-7 text-slate-600">
                            A shared checklist helps make the transition from planning to travel feel more manageable.
                        </p>
                    
                    </div>

                    <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
                        {DEPARTURE_STEPS.map((step, index) => (
                            <li
                                key={step.title}
                                className="relative rounded-[1.4rem] border border-slate-200/80 bg-white p-5 shadow-[0_10px_32px_rgba(15,23,42,0.04)] sm:p-6"
                            >
                                <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-[#9d3e84] text-sm font-extrabold text-white shadow-lg shadow-primary/20">
                                    0{index + 1}
                                </span>
                                <h3 className="mt-5 text-lg font-extrabold text-slate-900">
                                    {step.title}
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-slate-600">
                                    {step.text}
                                </p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section
                id="parent-faq"
                className="scroll-mt-32 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
            >
                <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
                    <div className="flex flex-col items-start">
                        <SectionHeading
                            number="05"
                            eyebrow="Good questions, clear answers"
                            title="Frequently Asked Questions"
                            intro="A few common questions families ask while planning for study abroad."
                            icon={CircleHelp}
                        />
                        <PageCTA
                            href="/branches"
                            icon={MapPin}
                            variant="darkPrimary"
                            className="mt-8"
                        >
                            Find a nearby office
                        </PageCTA>
                    </div>
                    <div className="space-y-3">
                        {FAQS.map((faq, index) => (
                            <details
                                key={faq.question}
                                open={index === 0}
                                className="group rounded-2xl border border-slate-200/80 bg-white shadow-sm transition open:border-primary/20 open:shadow-[0_14px_38px_rgba(15,23,42,0.07)]"
                            >
                                <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-5 [&::-webkit-details-marker]:hidden sm:px-6">
                                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-xs font-extrabold text-slate-500 transition group-open:bg-primary group-open:text-white">
                                        0{index + 1}
                                    </span>
                                    <span className="flex-1 text-sm font-extrabold leading-6 text-slate-800 group-open:text-primary sm:text-base">
                                        {faq.question}
                                    </span>
                                    <ChevronDown
                                        size={18}
                                        aria-hidden="true"
                                        className="shrink-0 text-slate-400 transition duration-200 group-open:rotate-180 group-open:text-primary"
                                    />
                                </summary>
                                <div className="ml-[3.75rem] border-t border-slate-100 px-5 py-4 text-sm leading-7 text-slate-600 sm:ml-[4.25rem] sm:px-6">
                                    {faq.answer}
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-[#f7f9fc] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div>
                            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-secondary">
                                Keep exploring
                            </p>
                            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                                Useful next steps
                            </h2>
                        </div>
                        <p className="max-w-md text-sm leading-6 text-slate-600">
                            Keep your family&apos;s plans moving with these related resources.
                        </p>
                    </div>

                    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {RELATED_LINKS.map(({ href, icon: Icon, title, text }) => (
                            <Link
                                key={href}
                                href={href}
                                className="group flex min-h-44 flex-col rounded-[1.4rem] border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-secondary/25 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)] sm:p-6"
                            >
                                <span className="flex size-11 items-center justify-center rounded-2xl bg-sky-50 text-secondary transition group-hover:bg-secondary group-hover:text-white">
                                    <Icon size={20} aria-hidden="true" />
                                </span>
                                <span className="mt-5 flex items-center justify-between gap-3">
                                    <span className="font-extrabold text-slate-900 group-hover:text-secondary">
                                        {title}
                                    </span>
                                </span>
                                <span className="mt-1 text-sm leading-6 text-slate-600">{text}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-darkPrimary via-[#26366f] to-secondary px-6 py-9 text-white shadow-[0_24px_70px_rgba(15,23,42,0.18)] sm:rounded-[2.5rem] sm:px-10 sm:py-12 lg:px-14">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-16 -top-32 size-80 rounded-full bg-white/10 blur-[90px]"
                    />
                    <div className="relative">
                        <div className="max-w-2xl">
                            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-sky-200">
                                Here for the whole family
                            </p>
                            <h2 className="mt-3 text-2xl font-black leading-tight sm:text-3xl">
                                Every big journey starts with a good conversation.
                            </h2>
                            <p className="mt-3 text-sm leading-6 text-white/75 sm:text-base">
                                Talk through your student&apos;s goals and questions with the Medcity Overseas team.
                            </p>
                            <CounsellorActions
                                dark
                                className="mt-6"
                                callText="Call Medcity"
                                whatsappText="WhatsApp our team"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
