import PageSchema from "@/components/seo/PageSchema";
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

const PATH = "/german-language-institute-kerala";
const TITLE = "German Language Courses in Kerala";
const DESCRIPTION =
    "Explore German language training in Kerala, from A1 to B2, with online and classroom options, exam preparation and guidance for Germany study pathways.";
const UPDATED = "2026-12-04";
const IMAGE = "/assets/study-in-germany.webp";
const KEYWORDS = [
    "German language institute in Kerala",
    "German language course Kerala",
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
                name={`${TITLE} | Medcity Overseas`}
                headline={TITLE}
                description={DESCRIPTION}
                dateModified={UPDATED}
                image={IMAGE}
                breadcrumbs={BREADCRUMBS}
                about={{ "@type": "Thing", name: "German language training for Germany pathways" }}
                faqs={FAQS}
            />
            <GermanLanguageHero />
            <CourseLevelsSection />
            <GermanSkillsSection />
            <LearningSystemSection />
            <ExamPreparationSection />
            <GermanyPathwaysSection />
            <GermanCourseFaqSection />
            <GermanLanguageContactSection />
        </>
    );
}
