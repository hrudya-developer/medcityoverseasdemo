
"use client";

import Link from "next/link";

import {
  Globe2,
  BriefcaseBusiness,
  Users,
  Brain,
  Network,
  FlaskConical,
  ArrowUpRight,
  GraduationCap,
  Sparkles,
  MoveUpRight,
  Compass,
  Star,
} from "lucide-react";

const benefits = [
    {
        id: 1,
        title: "Globally Recognized Degrees",
        description:
            "Earn internationally recognized qualifications that open doors to exciting academic and professional opportunities worldwide.",
        icon: Globe2,
        number: "01",
        theme: "pink",
        span: "lg:col-span-7",
        featured: true,
        tag: "GLOBAL EDUCATION",
    },
    {
        id: 2,
        title: "Better Career Opportunities",
        description:
            "Explore international job markets, connect with global companies and build a career without borders.",
        icon: BriefcaseBusiness,
        number: "02",
        theme: "blue",
        span: "lg:col-span-5",
        tag: "CAREER GROWTH",
    },
    {
        id: 3,
        title: "Cultural Exposure",
        description:
            "Experience different cultures, meet people from diverse backgrounds and develop a global perspective.",
        icon: Users,
        number: "03",
        theme: "orange",
        span: "lg:col-span-4",
        tag: "NEW EXPERIENCES",
    },
    {
        id: 4,
        title: "Personal Growth & Independence",
        description:
            "Become more confident, independent and responsible while learning to navigate life in a new country.",
        icon: Brain,
        number: "04",
        theme: "purple",
        span: "lg:col-span-4",
        tag: "SELF DEVELOPMENT",
    },
    {
        id: 5,
        title: "Build Global Connections",
        description:
            "Create meaningful relationships with international students, professors and industry professionals.",
        icon: Network,
        number: "05",
        theme: "green",
        span: "lg:col-span-4",
        tag: "GLOBAL NETWORK",
    },
    {
        id: 6,
        title: "Practical Learning Experience",
        description:
            "Gain hands-on experience through industry-oriented education, research and modern learning facilities.",
        icon: FlaskConical,
        number: "06",
        theme: "cyan",
        span: "lg:col-span-12",
        featured: true,
        tag: "LEARN BY EXPERIENCE",
    },
];

const themeStyles = {
    pink: {
        bg: "bg-[#fff0f5]",
        icon: "bg-[#fbd5e3]",
        iconColor: "text-[#c01f53]",
        number: "text-[#c01f53]/10",
        tag: "text-[#c01f53] bg-white/80",
        decoration: "bg-[#f5b5cd]",
        border: "group-hover:border-[#c01f53]/30",
        hover: "group-hover:bg-[#fff8fa]",
    },
    blue: {
        bg: "bg-[#eef4ff]",
        icon: "bg-[#d9e6ff]",
        iconColor: "text-blue-600",
        number: "text-blue-600/10",
        tag: "text-blue-700 bg-white/80",
        decoration: "bg-blue-300",
        border: "group-hover:border-blue-300",
        hover: "group-hover:bg-[#f8faff]",
    },
    orange: {
        bg: "bg-[#fff3e8]",
        icon: "bg-[#ffe1c5]",
        iconColor: "text-orange-600",
        number: "text-orange-600/10",
        tag: "text-orange-700 bg-white/80",
        decoration: "bg-orange-300",
        border: "group-hover:border-orange-300",
        hover: "group-hover:bg-[#fffaf5]",
    },
    purple: {
        bg: "bg-[#f3efff]",
        icon: "bg-[#e4d9ff]",
        iconColor: "text-violet-600",
        number: "text-violet-600/10",
        tag: "text-violet-700 bg-white/80",
        decoration: "bg-violet-300",
        border: "group-hover:border-violet-300",
        hover: "group-hover:bg-[#faf8ff]",
    },
    green: {
        bg: "bg-[#edfaf3]",
        icon: "bg-[#d1f1df]",
        iconColor: "text-emerald-700",
        number: "text-emerald-600/10",
        tag: "text-emerald-700 bg-white/80",
        decoration: "bg-emerald-300",
        border: "group-hover:border-emerald-300",
        hover: "group-hover:bg-[#f7fdf9]",
    },
    cyan: {
        bg: "bg-[#eaf8fc]",
        icon: "bg-[#cceef7]",
        iconColor: "text-cyan-700",
        number: "text-cyan-700/10",
        tag: "text-cyan-800 bg-white/80",
        decoration: "bg-cyan-300",
        border: "group-hover:border-cyan-300",
        hover: "group-hover:bg-[#f7fcff]",
    },
};

const StudyAbroadBenefits = () => {
    return (
        <section className="relative isolate overflow-hidden bg-[#faf9fc] py-16 sm:py-20 lg:py-24">

            {/* Background Decorations */}
            <div className="pointer-events-none absolute -left-48 top-20 -z-10 h-[450px] w-[450px] rounded-full bg-pink-200/30 blur-[110px]" />

            <div className="pointer-events-none absolute -right-48 top-[35%] -z-10 h-[450px] w-[450px] rounded-full bg-blue-200/30 blur-[110px]" />

            <div className="pointer-events-none absolute bottom-0 left-1/3 -z-10 h-80 w-80 rounded-full bg-purple-100/50 blur-[100px]" />

            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

                {/* ================= HEADING ================= */}

                <div className="mb-12 flex flex-col items-center text-center sm:mb-16">

                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c01f53]/15 bg-white px-4 py-2 shadow-[0_4px_20px_rgba(192,31,83,0.06)]">

                        <Sparkles
                            size={15}
                            className="text-[#c01f53]"
                        />

                        <span className="text-[10px] font-extrabold uppercase tracking-[2px] text-[#c01f53] sm:text-xs">
                            Beyond Borders, Beyond Limits
                        </span>

                    </div>

                    <h2 className="max-w-3xl text-3xl font-extrabold leading-[1.2] tracking-tight text-[#202033] sm:text-4xl lg:text-5xl">

                        Your World Is Bigger.

                        <span className="mt-1 block bg-gradient-to-r from-[#c01f53] via-[#e14c79] to-[#8b5cf6] bg-clip-text text-transparent">
                            Your Education Should Be Too.
                        </span>

                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
                        An international education is more than a degree.
                        It is an opportunity to discover your potential,
                        experience new cultures and create a future full
                        of possibilities.
                    </p>

                    {/* Decorative mini indicators */}
                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">

                        <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
                            <Globe2 size={15} className="text-[#c01f53]" />
                            <span className="text-xs font-semibold text-slate-600">
                                Think Globally
                            </span>
                        </div>

                        <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
                            <GraduationCap size={16} className="text-blue-600" />
                            <span className="text-xs font-semibold text-slate-600">
                                Learn Beyond Borders
                            </span>
                        </div>

                        <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
                            <Star size={15} className="text-orange-500" />
                            <span className="text-xs font-semibold text-slate-600">
                                Grow Without Limits
                            </span>
                        </div>

                    </div>

                </div>


                {/* ================= BENTO BENEFITS GRID ================= */}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">

                    {benefits.map((benefit) => {

                        const Icon = benefit.icon;
                        const theme = themeStyles[benefit.theme];

                        return (

                            <article
                                key={benefit.id}
                                className={`
                                    group relative isolate overflow-hidden
                                    rounded-[26px] border border-white
                                    bg-white p-6
                                    shadow-[0_8px_35px_rgba(31,25,45,0.045)]
                                    transition-all duration-500
                                    hover:-translate-y-1.5
                                    hover:shadow-[0_20px_50px_rgba(31,25,45,0.09)]
                                    sm:p-7 lg:p-8
                                    ${benefit.span}
                                    ${theme.border}
                                `}
                            >

                                {/* Card background accent */}
                                <div
                                    className={`absolute right-0 top-0 -z-10 h-48 w-48 rounded-full opacity-50 blur-3xl transition-all duration-500 group-hover:scale-150 ${theme.bg}`}
                                />

                                {/* Large background number */}
                                <span
                                    className={`pointer-events-none absolute -bottom-10 -right-1 -z-10 select-none text-[130px] font-black leading-none tracking-tighter transition-transform duration-500 group-hover:scale-110 sm:text-[155px] ${theme.number}`}
                                >
                                    {benefit.number}
                                </span>

                                {/* Top section */}
                                <div className="flex items-start justify-between gap-4">

                                    <div
                                        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[18px] transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 sm:h-16 sm:w-16 ${theme.icon}`}
                                    >
                                        <Icon
                                            size={29}
                                            strokeWidth={1.7}
                                            className={theme.iconColor}
                                        />
                                    </div>

                                    <span
                                        className={`rounded-full px-3 py-1.5 text-[9px] font-extrabold tracking-[1.2px] sm:text-[10px] ${theme.tag}`}
                                    >
                                        {benefit.tag}
                                    </span>

                                </div>


                                {/* Card Content */}
                                <div className={`mt-8 ${benefit.id === 1 || benefit.id === 6 ? "max-w-2xl" : "max-w-sm"}`}>

                                    <div className="mb-2 text-[11px] font-bold tracking-[2px] text-slate-300">
                                        BENEFIT {benefit.number}
                                    </div>

                                    <h3 className="max-w-lg text-xl font-extrabold leading-snug text-[#252438] transition-colors duration-300 group-hover:text-[#c01f53] sm:text-2xl">
                                        {benefit.title}
                                    </h3>

                                    <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">
                                        {benefit.description}
                                    </p>

                                </div>


                                {/* Bottom accent */}
                                <div className="mt-7 flex items-center justify-between">

                                    <div className={`h-1 w-12 rounded-full transition-all duration-500 group-hover:w-24 ${theme.decoration}`} />

                                    <div className={`flex h-9 w-9 items-center justify-center rounded-full bg-white opacity-0 shadow-sm transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 ${theme.iconColor}`}>
                                        <MoveUpRight size={17} />
                                    </div>

                                </div>

                            </article>

                        );
                    })}

                </div>


                {/* ================= CTA SECTION ================= */}

                <div className="relative mt-16 overflow-hidden rounded-[30px] bg-[#17182e] px-6 py-10 shadow-[0_20px_60px_rgba(23,24,46,0.15)] sm:px-10 sm:py-12 lg:mt-20 lg:px-14">

                    {/* Colourful decorative shapes */}
                    <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#c01f53]/30 blur-[75px]" />

                    <div className="pointer-events-none absolute -bottom-32 left-[35%] h-64 w-64 rounded-full bg-violet-600/25 blur-[80px]" />

                    <div className="pointer-events-none absolute right-[25%] top-0 h-full w-px bg-white/[0.05]" />

                    <div className="relative flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">

                        {/* CTA Content */}
                        <div className="flex flex-col items-center gap-5 md:flex-row md:gap-6">

                            <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-[22px] border border-white/10 bg-gradient-to-br from-[#c01f53] to-[#8e285c] text-white shadow-lg shadow-[#c01f53]/20">

                                <GraduationCap size={34} strokeWidth={1.7} />

                            </div>

                            <div>

                                <div className="mb-2 flex items-center justify-center gap-2 md:justify-start">
                                    <Compass size={14} className="text-[#f4a6c1]" />
                                    <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#f4a6c1]">
                                        Make Your Move
                                    </span>
                                </div>

                                <h3 className="text-xl font-extrabold leading-snug text-white sm:text-2xl lg:text-3xl">
                                    Your Global Journey Starts Here!
                                </h3>

                                <p className="mt-2 max-w-lg text-sm leading-6 text-slate-300">
                                    Let our experts help you find the right
                                    destination and turn your study abroad
                                    dreams into reality.
                                </p>

                            </div>

                        </div>


                        {/* CTA Button */}
                        <Link
                            href="/contact-us"
                            className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-[#c01f53] px-7 py-4 text-sm font-bold text-white shadow-[0_8px_25px_rgba(192,31,83,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#dc2862]"
                        >

                            Get Free Counselling

                            <ArrowUpRight
                                size={19}
                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />

                        </Link>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default StudyAbroadBenefits;
