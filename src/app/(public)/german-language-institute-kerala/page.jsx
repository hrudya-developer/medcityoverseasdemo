import PageSchema from "@/components/seo/PageSchema";
import QuickAnswer from "@/components/seo/QuickAnswer";
import { guideMetadata } from "@/lib/guideMeta";

import CourseLevelsSection from "./components/CourseLevelsSection";
import ExamPreparationSection from "./components/ExamPreparationSection";
import GermanCourseFaqSection from "./components/GermanCourseFaqSection";
import GermanLanguageContactSection from "./components/GermanLanguageContactSection";
import GermanLanguageHero from "./components/GermanLanguageHero";
import GermanSkillsSection from "./components/GermanSkillsSection";
import GermanyPathwaysSection from "./components/GermanyPathwaysSection";
import LearningSystemSection from "./components/LearningSystemSection";
import { FAQS } from "./data";
import GermanOnline from "./components/GermanOnline";
import GermanSkillsSection2 from "./components/GermanSkillsSection2";

const PATH = "/german-language-institute-kerala";
const TITLE = "German Language Institute in Kerala";
const HEADLINE = "Learn German in Kerala for your next chapter";
const DESCRIPTION =
    "German language classes in Kerala from A1 to B2, with online or classroom formats, exam practice and Germany study or work guidance. Ask about current batches.";
const UPDATED = "2026-12-04";
const IMAGE = "/assets/study-in-germany.webp";
const KEYWORDS = [
    "German language institute in Kerala",
    "German language course Kerala",
    "German language classes in Kerala",
    "German language training Kerala",
    "German A1 A2 B1 B2 classes",
    "German classes online Kerala",
    "Goethe TELC ÖSD preparation",
    "German for Ausbildung in Germany",
    "German for nursing in Germany",
];
const BREADCRUMBS = [
    { name: "Home", path: "/" },
    { name: TITLE, path: PATH },
];

export async function generateMetadata() {
    const metadata = await guideMetadata({
        path: PATH,
        title: TITLE,
        description: DESCRIPTION,
        image: IMAGE,
        imageAlt: "German flag outside the Reichstag building in Berlin",
    });

    return {
        ...metadata,
        keywords: [...new Set([...KEYWORDS, ...[].concat(metadata.keywords ?? [])])],
    };
}

export default function GermanLanguageInstituteKeralaPage() {
    return (
        <>
            <PageSchema
                path={PATH}
                type="Article"
                name={`${TITLE} | Medcity Study Abroad`}
                headline={HEADLINE}
                description={DESCRIPTION}
                dateModified={UPDATED}
                image={IMAGE}
                breadcrumbs={BREADCRUMBS}
                about={{ "@type": "Thing", name: "German language training for Germany pathways" }}
                faqs={FAQS}
            />
            <GermanLanguageHero />
            <QuickAnswer updated={UPDATED} showContact={false} className="pt-6 sm:pt-10">
                German language classes in Kerala cover A1 through B2, with online or
                classroom formats and practice for Goethe, telc and ÖSD exams. Your
                starting level, schedule and current batch availability depend on your
                experience and goals, so confirm details with the academic team.
            </QuickAnswer>
            <CourseLevelsSection />
            {/* <GermanSkillsSection /> */}
            <GermanSkillsSection2 />
            <GermanOnline />
            <LearningSystemSection />
            <ExamPreparationSection />
            <GermanyPathwaysSection />
            <GermanCourseFaqSection />
            <GermanLanguageContactSection />
        </>
    );
}
