import {
    BookOpen,
    ClipboardCheck,
    GraduationCap,
    Headphones,
    Languages,
    Mic2,
    MessageCircle,
    PenLine,
    ShieldCheck,
    Sparkles,
} from "lucide-react";

export const LEVELS = [
    {
        level: "A1",
        name: "Beginner",
        title: "Start with the essentials",
        description:
            "Learn simple introductions, everyday phrases, basic sentence patterns and vocabulary for familiar situations.",
        duration: "About 1.5–2 months",
        icon: Sparkles,
        color: "border-rose-200 bg-rose-50 text-primary",
        badge: "bg-primary",
    },
    {
        level: "A2",
        name: "Elementary",
        title: "Handle everyday conversations",
        description:
            "Build on your foundation with practical language for travel, appointments, shopping and routine conversations.",
        duration: "About 2 months",
        icon: MessageCircle,
        color: "border-sky-200 bg-sky-50 text-secondary",
        badge: "bg-secondary",
    },
    {
        level: "B1",
        name: "Intermediate",
        title: "Communicate more independently",
        description:
            "Practise explaining experiences, sharing plans and opinions, and understanding clear conversations on familiar topics.",
        duration: "About 2–3 months",
        icon: Languages,
        color: "border-amber-200 bg-amber-50 text-amber-800",
        badge: "bg-logoYellow text-darkPrimary",
    },
    {
        level: "B2",
        name: "Upper intermediate",
        title: "Develop confident fluency",
        description:
            "Strengthen your ability to discuss more complex ideas and communicate in academic or professional settings.",
        duration: "About 3 months",
        icon: GraduationCap,
        color: "border-violet-200 bg-violet-50 text-violet-800",
        badge: "bg-darkPrimary",
    },
];

export const SKILLS = [
    {
        icon: Mic2,
        title: "Speaking",
        text: "Build confidence through conversation practice, pronunciation work and level-appropriate speaking tasks.",
        color: "bg-rose-100 text-primary",
    },
    {
        icon: Headphones,
        title: "Listening",
        text: "Train your ear with spoken German, everyday dialogues and practice activities suited to your level.",
        color: "bg-sky-100 text-secondary",
    },
    {
        icon: BookOpen,
        title: "Reading",
        text: "Work through useful written material, from short messages and notices to more detailed texts.",
        color: "bg-amber-100 text-amber-800",
    },
    {
        icon: PenLine,
        title: "Writing",
        text: "Practise writing clearly, with feedback on sentence structure, grammar and vocabulary.",
        color: "bg-violet-100 text-violet-800",
    },
];

export const LEARNING_STEPS = [
    {
        number: "01",
        title: "Choose a suitable starting point",
        text: "Discuss your previous German study, current ability and Germany plans before selecting a level.",
    },
    {
        number: "02",
        title: "Learn in a clear sequence",
        text: "Build grammar, vocabulary and communication skills through structured, trainer-led lessons.",
    },
    {
        number: "03",
        title: "Practise between classes",
        text: "Reinforce what you learn with activities and course resources; available materials may depend on your plan.",
    },
    {
        number: "04",
        title: "Review and improve",
        text: "Use trainer feedback, progress checks and exam-style practice to identify what to work on next.",
    },
];

export const PATHWAYS = [
    {
        icon: GraduationCap,
        title: "Higher education",
        text: "Explore how German language ability may fit into a university plan.",
        href: "/study-in-germany",
        linkText: "Study in Germany",
        color: "bg-sky-50 text-secondary",
    },
    {
        icon: ShieldCheck,
        title: "Nursing careers",
        text: "Learn about language expectations and nursing-related Germany routes.",
        href: "/nursing-in-germany-for-indian-nurses",
        linkText: "Nursing in Germany",
        color: "bg-rose-50 text-primary",
    },
    {
        icon: ClipboardCheck,
        title: "Vocational training",
        text: "Understand the German Ausbildung pathway and its application steps.",
        href: "/study-in-germany/nursing-ausbildung",
        linkText: "Nursing Ausbildung",
        color: "bg-amber-50 text-amber-800",
    },
];

export const FAQS = [
    {
        question: "Can I begin German as a complete beginner?",
        answer:
            "Yes. A1 is intended for learners starting from the basics. If you have studied before, ask the academic team about an appropriate starting level rather than repeating material unnecessarily.",
    },
    {
        question: "Are German classes available online and in person?",
        answer:
            "Both online and classroom formats are described by the academy. Current batches, locations, schedules and availability can change, so contact the team to check the options that suit you.",
    },
    {
        question: "Does completing a course guarantee that I will pass Goethe, TELC or ÖSD?",
        answer:
            "No course can guarantee an exam result. Training can help you practise the relevant language skills and become familiar with exam-style tasks, but your result depends on your preparation and performance.",
    },
    {
        question: "Which German level will I need for Germany?",
        answer:
            "The required level depends on the university, employer, training programme or authority involved. Confirm the latest requirement directly with the organisation responsible for your chosen pathway before enrolling or applying.",
    },
    {
        question: "How long does each German level take?",
        answer:
            "Indicative level durations are shown on this page, but the actual schedule may vary with the batch format, class timetable and your learning pace. Ask the team for the current plan before you enrol.",
    },
];
