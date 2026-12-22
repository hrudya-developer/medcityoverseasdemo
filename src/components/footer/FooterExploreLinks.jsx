import Link from "next/link";
import {
    ArrowUpRight,
    BriefcaseBusiness,
    GraduationCap,
    UsersRound,
} from "lucide-react";

const exploreGroups = [
    {
        id: "programs",
        number: "01",
        title: "Programs & Courses",
        subtitle: "Find your learning path",
        icon: GraduationCap,
        cardBg: "bg-gradient-to-br from-[#F7F3FF] via-[#FDF7FC] to-[#FFF3F6]",
        border: "border-[#EAE2F8]",
        iconGradient: "from-[#4CE4C3] to-[#1EC89B]",
        iconShadow: "shadow-[#1EC89B]/25",
        decoBg: "bg-[#E6DCFB]/60",
        links: [
            { label: "Language Programs", href: "/courses-at-medcity" },
            { label: "German Programs", href: "/study-in-germany" },
            { label: "Popular Courses", href: "/popular-courses" },
            {
                label: "Online Courses at Medcity",
                href: "https://medcityacademy.com/online-courses/#mia-course-catalog",
                external: true,
            },
        ],
    },
    {
        id: "services",
        number: "02",
        title: "Services & Migration",
        subtitle: "Make your global move",
        icon: BriefcaseBusiness,
        cardBg: "bg-gradient-to-r from-[#EEF6FF] via-[#F4FAFF] to-[#EAFBF5]",
        border: "border-[#DCEEF5]",
        iconGradient: "from-[#FFD24C] to-[#F59E0B]",
        iconShadow: "shadow-[#F59E0B]/25",
        decoBg: "bg-[#D5F0EC]/65",
        links: [
            { label: "Add-on Services", href: "/add-on-services" },
            { label: "Migrate to Canada", href: "/migrate-to-canada" },
            { label: "Migrate to Australia", href: "/migrate-to-australia" },
            {
                label: "Nurses Placement Support",
                href: "/placement-assistance-nursing",
            },
        ],
    },
    {
        id: "community",
        number: "03",
        title: "Stories & Community",
        subtitle: "Explore real experiences",
        icon: UsersRound,
        cardBg: "bg-gradient-to-r from-[#FFF8E8] via-[#FFF6F0] to-[#FFF0EC]",
        border: "border-[#F7E5DA]",
        iconGradient: "from-[#FF85A1] to-[#F43F5E]",
        iconShadow: "shadow-[#F43F5E]/25",
        decoBg: "bg-[#FDE0D8]/65",
        links: [
            { label: "Community Posts", href: "/community-posts" },
            { label: "Awards & Achievements", href: "/awards-achievements" },
            { label: "Nurses in Germany", href: "/nurses-stories-germany" },
            {
                label: "Download Mobile App",
                href: "https://play.google.com/store/apps/details?id=com.medcity.overseas",
                external: true,
            },
        ],
    },
];

function ExplorePill({ item }) {
    const className = `
        group/link flex min-w-0 items-center justify-between gap-3
        rounded-xl border border-white/90 bg-white/85
        px-4 py-3 text-[13.5px] font-semibold text-[#1E293B]
        shadow-[0_2px_10px_rgba(15,23,42,0.03)]
        backdrop-blur-sm
        transition-all duration-200
        hover:-translate-y-0.5 hover:border-white hover:bg-white
        hover:text-[#0F172A]
        hover:shadow-[0_8px_20px_rgba(15,23,42,0.06)]
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-[#4F46E5]/40
    `;

    const content = (
        <>
            <span className="min-w-0 truncate">{item.label}</span>
            <ArrowUpRight
                size={15}
                className="shrink-0 text-[#64748B] transition-all duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-[#0F172A]"
            />
        </>
    );

    return item.external ? (
        <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={className}
        >
            {content}
        </a>
    ) : (
        <Link href={item.href} className={className}>
            {content}
        </Link>
    );
}

function FeaturedCard({ group }) {
    const Icon = group.icon;

    return (
        <article
            className={`
                group relative isolate flex h-full min-w-0 flex-col overflow-hidden
                rounded-[24px] border ${group.border} ${group.cardBg}
                p-6 shadow-[0_10px_30px_rgba(71,85,105,0.06)]
                transition-all duration-300
                hover:shadow-[0_16px_38px_rgba(71,85,105,0.1)]
                sm:p-7
            `}
        >
            {/* Top-right decorative circle & dashed ring */}
            <div
                aria-hidden="true"
                className={`pointer-events-none absolute -right-10 -top-10 size-40 rounded-full ${group.decoBg}`}
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 size-48 rounded-full border border-dashed border-[#C4B5FD]/60"
            />

            {/* Header */}
            <div className="relative flex items-start justify-between gap-4">
                <div className="flex min-w-0 items-center gap-4">
                    <div
                        className={`
                            flex size-13 shrink-0 items-center justify-center
                            rounded-2xl bg-gradient-to-br ${group.iconGradient}
                            text-white shadow-lg ${group.iconShadow}
                            transition-transform duration-300
                            group-hover:scale-105
                        `}
                    >
                        <Icon size={25} strokeWidth={1.9} />
                    </div>

                    <div className="min-w-0">
                        <div className="mb-1 flex items-center gap-2">
                            <span className="text-[11px] font-bold tracking-[0.14em] text-[#475569]">
                                {group.number}
                            </span>
                            <span className="h-px w-6 bg-[#CBD5E1]" />
                            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                                Explore
                            </span>
                        </div>

                        <h4 className="text-lg font-bold tracking-tight text-[#0F172A]">
                            {group.title}
                        </h4>
                    </div>
                </div>

                <span
                    aria-hidden="true"
                    className="
                        flex size-9 shrink-0 items-center justify-center
                        rounded-full border border-[#E2D9F3] bg-white/80
                        text-[#7C3AED] shadow-sm backdrop-blur-sm
                        transition-all duration-300
                        group-hover:border-[#7C3AED] group-hover:bg-[#7C3AED]
                        group-hover:text-white
                    "
                >
                    <ArrowUpRight size={16} />
                </span>
            </div>

            {/* Subtitle */}
            <p className="relative mt-5 text-[13px] font-medium text-[#64748B]">
                {group.subtitle}
            </p>

            {/* Divider */}
            <div className="relative my-4 h-px bg-[#E2E8F0]/70" />

            {/* Vertical link pills */}
            <ul className="relative mt-auto flex flex-col gap-2.5">
                {group.links.map((item) => (
                    <li key={item.href} className="min-w-0">
                        <ExplorePill item={item} />
                    </li>
                ))}
            </ul>
        </article>
    );
}

function HorizontalCard({ group }) {
    const Icon = group.icon;

    return (
        <article
            className={`
                group relative isolate flex min-w-0 flex-1 flex-col overflow-hidden
                rounded-[24px] border ${group.border} ${group.cardBg}
                p-6 shadow-[0_10px_30px_rgba(71,85,105,0.06)]
                transition-all duration-300
                hover:shadow-[0_16px_38px_rgba(71,85,105,0.1)]
                sm:p-7
                xl:flex-row xl:items-center xl:gap-8
            `}
        >
            {/* Subtle decorative circle */}
            <div
                aria-hidden="true"
                className={`pointer-events-none absolute -right-10 -top-12 size-44 rounded-full ${group.decoBg}`}
            />

            {/* Left info column */}
            <div className="relative flex min-w-0 shrink-0 flex-col xl:w-[235px]">
                <div className="flex items-center gap-4">
                    <div
                        className={`
                            flex size-13 shrink-0 items-center justify-center
                            rounded-2xl bg-gradient-to-br ${group.iconGradient}
                            text-white shadow-lg ${group.iconShadow}
                            transition-transform duration-300
                            group-hover:scale-105
                        `}
                    >
                        <Icon size={25} strokeWidth={1.9} />
                    </div>

                    <div className="min-w-0">
                        <div className="mb-1 flex items-center gap-2">
                            <span className="text-[11px] font-bold tracking-[0.14em] text-[#475569]">
                                {group.number}
                            </span>
                            <span className="h-px w-6 bg-[#CBD5E1]" />
                            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                                Explore
                            </span>
                        </div>

                        <h4 className="text-lg font-bold tracking-tight text-[#0F172A]">
                            {group.title}
                        </h4>
                    </div>
                </div>

                <p className="mt-4 text-[13px] font-medium text-[#64748B]">
                    {group.subtitle}
                </p>
            </div>

            {/* Right 2x2 link pills */}
            <ul className="relative mt-5 grid min-w-0 flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2 xl:mt-0">
                {group.links.map((item) => (
                    <li key={item.href} className="min-w-0">
                        <ExplorePill item={item} />
                    </li>
                ))}
            </ul>
        </article>
    );
}

export default function FooterExploreLinks() {
    const [featuredGroup, ...horizontalGroups] = exploreGroups;

    return (
        <nav
            aria-label="Explore Medcity"
            className="relative isolate w-full overflow-hidden bg-[#F8F9FF] py-12 sm:py-14 lg:py-16"
        >
         
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 size-80 rounded-full bg-[#F3E8FF]/60 blur-3xl"
            />

            <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
                {/* Section heading */}
                <div className="mb-8 flex flex-col gap-4 sm:mb-10 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#C7D2FE] bg-[#EEF2FF]/80 px-3.5 py-1.5">
                            <span className="size-1.5 rounded-full bg-secondary" />
                            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-secondary">
                                Explore Medcity
                            </span>
                        </div>

                        <h3 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                            Explore.{" "}
                            <span className="text-secondary">Discover.</span>{" "}
                            <span className="text-primary">Grow.</span>
                        </h3>
                    </div>

                    <p className="max-w-sm text-sm leading-6 text-[#475569] lg:text-right">
                        Everything you need to take the next step towards your
                        international future.
                    </p>
                </div>

                {/* Asymmetrical Bento Grid */}
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
                    {/* Left tall featured card */}
                    <div className="min-w-0 lg:col-span-4">
                        <FeaturedCard group={featuredGroup} />
                    </div>

                    {/* Right stacked horizontal cards */}
                    <div className="flex min-w-0 flex-col gap-5 lg:col-span-8 lg:gap-6">
                        {horizontalGroups.map((group) => (
                            <HorizontalCard key={group.id} group={group} />
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
}