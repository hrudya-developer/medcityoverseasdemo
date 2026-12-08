import {
    Briefcase,
    FileEdit,
    Lightbulb,
    Mail,
    MapPin,
    Plane,
} from "lucide-react";

export const studyAbroadSteps = [
    {
        id: "01",
        title: "Why Study Abroad?",
        description:
            "Explore the benefits of studying abroad and discover how international education can shape your future.",
        Icon: Lightbulb,
        link: "/study-abroad-benefits",
    },
    {
        id: "02",
        title: "Where and What to Study?",
        description:
            "Find the right country, university, and programme that match your academic goals and career plans.",
        Icon: MapPin,
        link: "/courses",
    },
    {
        id: "03",
        title: "How Do I Apply?",
        description:
            "Understand the application process, required documents, admission criteria, and important timelines.",
        Icon: FileEdit,
        link:"/contact-us",
    },
    {
        id: "04",
        title: "After Receiving an Offer",
        description:
            "Review your university offer, accept your place, and complete the required admission formalities.",
        Icon: Mail,
        link:"/contact-us",
    },
    {
        id: "05",
        title: "Prepare to Depart",
        description:
            "Plan your finances, organise essential documents, arrange accommodation, and prepare for your journey.",
        Icon: Briefcase,
        link:"/contact-us",
    },
    {
        id: "06",
        title: "Arrive and Thrive",
        description:
            "Settle into your new environment, adapt to student life, and make the most of your international experience.",
        Icon: Plane,
        link:"/contact-us",
    },
];