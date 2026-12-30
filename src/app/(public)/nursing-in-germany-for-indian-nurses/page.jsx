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

/*
 * The recognition (Anerkennung) route for nurses qualified in India
 * (GNM, BSc). Guidance and training only: Medcity does not offer job
 * placement. Every rule links the German law or official page it comes
 * from, checked on UPDATED.
 */

const PATH = "/nursing-in-germany-for-indian-nurses";
const UPDATED = "2026-10-24";
const TITLE = "Nursing in Germany for Indian Nurses";
const DESCRIPTION =
    "Nursing in Germany for Indian nurses from Kerala: how recognition works, the B2 German level, the knowledge test or adaptation course, and official sources.";
const OG_IMAGE = "/og-images/study-in-germany.webp";
const GUIDE_SECTION_SURFACE =
    "!my-5 !max-w-6xl rounded-[1.75rem] border border-slate-200/70 bg-white/90 py-6 shadow-[0_16px_50px_rgba(15,23,42,0.06)] ring-1 ring-white/80 transition-shadow duration-300 hover:shadow-[0_20px_60px_rgba(15,23,42,0.09)] sm:py-8 lg:py-9";

const SRC = {
    makeIt: "https://www.make-it-in-germany.com/en/working-in-germany/professions-in-demand/nursing",
    bremen: "https://www.service.bremen.de/dienstleistungen/applying-for-recognition-as-a-nurse-with-a-professional-qualification-from-a-third-country-197553",
    recognition: "https://www.anerkennung-in-deutschland.de/en/",
    pflbg1: "https://www.gesetze-im-internet.de/pflbg/__1.html",
    pflbg2: "https://www.gesetze-im-internet.de/pflbg/__2.html",
    mission: "https://india.diplo.de/",
};

const BREADCRUMBS = [
    { name: "Home", path: "/" },
    { name: "Study abroad for nurses", path: "/study-abroad-for-nurses" },
    { name: "Nursing in Germany", path: PATH },
];

const FAQS = [
    {
        question: "How long does nursing recognition in Germany take?",
        answer:
            "There is no fixed time. The Bremen recognition office says processing time varies from case to case and it tells you if documents are missing. If a knowledge test or adaptation course is needed, add that time: an adaptation course lasts at most three years.",
    },
    {
        question: "Do I need B2 German to work as a nurse in Germany?",
        answer:
            "For recognition, yes: Make it in Germany and the Bremen recognition office both name level B2. You will also need good German every day on the ward.",
    },
    {
        question: "Is nursing recognition in Germany free?",
        answer:
            "Advice from the Service Center for Professional Recognition is free, according to Make it in Germany. The recognition procedure itself has a fee that depends on the time and effort needed, as the Bremen office explains, and translations, certified copies and a knowledge test or adaptation course can cost extra.",
    },
    {
        question: "Does Medcity Study Abroad find nursing jobs in Germany?",
        answer:
            "No. Medcity Study Abroad guides study applications and does not offer jobs, placements or migration advice. For nurses, we guide applications to study and training routes such as the UK MSc nursing route and nursing Ausbildung in Germany. For the recognition route, use the official recognition portal and the free advice of the Service Center for Professional Recognition.",
    },
];

const SOURCES = [
    { label: "Make it in Germany: nursing", href: SRC.makeIt, note: "Recognition routes and the German level for nurses." },
    { label: "Recognition as a nurse (Bremen)", href: SRC.bremen, note: "A state recognition office's requirements, documents and measures for non EU nurses." },
    { label: "Recognition in Germany", href: SRC.recognition, note: "The federal portal for having a foreign qualification recognised." },
    { label: "Nursing Professions Act, section 1", href: SRC.pflbg1, note: "Using the nursing title needs official permission." },
    { label: "German Missions in India", href: SRC.mission, note: "Visa information for applicants in India." },
];

export async function generateMetadata() {
    return guideMetadata({
        path: PATH,
        title: TITLE,
        description: DESCRIPTION,
        image: OG_IMAGE,
        imageAlt: "Nursing in Germany for Indian nurses with Medcity Study Abroad",
    });
}

export default function NursingInGermanyPage() {
    return (
        <div className="bg-white">
            <PageSchema
                path={PATH}
                type="Article"
                headline={TITLE}
                name={`${TITLE} | Medcity Study Abroad`}
                description={DESCRIPTION}
                dateModified={UPDATED}
                image={OG_IMAGE}
                breadcrumbs={BREADCRUMBS}
                about={{ "@type": "Occupation", name: "Nurse (Pflegefachfrau or Pflegefachmann)", occupationLocation: { "@type": "Country", name: "Germany" } }}
                faqs={FAQS}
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
                    eyebrow="Germany for qualified nurses"
                    title={TITLE}
                    breadcrumbs={BREADCRUMBS}
                    intro="Nursing in Germany for Indian nurses starts with recognition (Anerkennung) of your GNM or BSc qualification. You need German at B2, a decision from the state recognition office, and in many cases a knowledge test or an adaptation course before you can work under the German nursing title."
                />
            </div>

            <div className="relative isolate space-y-6 bg-gradient-to-b from-slate-50 via-white to-rose-50/30 py-10 sm:space-y-8 sm:py-14 lg:py-16">
                <QuickAnswer updated={UPDATED}>
                    Nurses qualified in India can work in Germany once their qualification is recognised and they hold permission to use the nursing title. Recognition normally needs German at B2. If your training differs from the German one, you close the gap with a knowledge test or an adaptation course of up to three years. Medcity Study Abroad does not give migration advice or offer jobs; it guides study and training routes, and German classes are available at Medcity International Academy.
                </QuickAnswer>

                <QuestionAnswer
                    eyebrow="Recognition"
                    question="How does recognition of an Indian nursing qualification work?"
                    answer="You apply to the recognition office of the German state where you will work, even from India. It compares your GNM or BSc training with German nursing training. If they match, you are recognised. If there are significant differences, you choose a knowledge test or an adaptation course. Make it in Germany also describes skipping the comparison and going straight to the adaptation route."
                    className="!py-4 sm:!py-5 lg:!py-6"
                />

                <GuideSection title="Recognition in plain steps" intro="The order below follows Make it in Germany and the Bremen recognition office." className={GUIDE_SECTION_SURFACE}>
                    <PointList
                        ordered
                        items={[
                            { title: "Get free advice", text: "the Service Center for Professional Recognition (ZSBA) advises on which route suits you, free of charge." },
                            { title: "Learn German", text: "recognition normally needs level B2, and the certificate is asked for during the procedure." },
                            { title: "Collect documents", text: "passport, CV, proof of your nursing qualification and training, proof of work experience, and later a police clearance, a medical certificate and the language certificate. The office tells you whether copies, certified copies or originals are needed." },
                            { title: "Apply for recognition", text: "to the state recognition office. You can apply before you move to Germany." },
                            { title: "Close any gap", text: "if differences are found, take a knowledge test (oral and practical parts) or an adaptation course of up to three years." },
                            { title: "Receive permission", text: "the title Pflegefachfrau or Pflegefachmann needs official permission under section 1 of the Nursing Professions Act." },
                        ]}
                    />
                    <Prose>
                        <p>
                            Make it in Germany explains a choice at step 4: a full equivalence assessment using your training records, or waiving it and going straight to a compensation measure. Waiving is faster and cheaper, but your extra training and experience are not counted, so the test or adaptation period may be longer. Read it on{" "}
                            <SourceLink href={SRC.makeIt}>Make it in Germany</SourceLink> and the{" "}
                            <SourceLink href={SRC.bremen}>Bremen recognition page</SourceLink>.
                        </p>
                    </Prose>
                </GuideSection>

                <GuideSection title="What German level do Indian nurses need?" className={GUIDE_SECTION_SURFACE}>
                    <Prose>
                        <p>
                            Both <SourceLink href={SRC.makeIt}>Make it in Germany</SourceLink> and the{" "}
                            <SourceLink href={SRC.bremen}>Bremen recognition office</SourceLink> name level B2 of the Common European Framework for recognition. Section 2 of the{" "}
                            <SourceLink href={SRC.pflbg2}>Nursing Professions Act</SourceLink> also requires the German needed to practise the profession.
                        </p>
                    </Prose>
                    <AcademyNote subjects="German" />
                </GuideSection>

                <GuideSection
                    title="Knowledge test or adaptation course?"
                    intro="If the recognition office finds significant differences, you choose how to show the missing knowledge. The Bremen office lets you choose either measure."
                    className={GUIDE_SECTION_SURFACE}
                >
                    <TableWrap minWidth={600}>
                        <thead className={theadClass}>
                            <tr>
                                <th scope="col" className={th}>Measure</th>
                                <th scope="col" className={th}>What it is</th>
                                <th scope="col" className={th}>Length</th>
                            </tr>
                        </thead>
                        <tbody className={tbodyClass}>
                            <tr>
                                <th scope="row" className={`${th} font-bold text-slate-900`}>Knowledge test (Kenntnisprüfung)</th>
                                <td className={th}>An exam on the areas where differences were found, with an oral and a practical part</td>
                                <td className={th}>Not recorded: ask the recognition office for exam dates</td>
                            </tr>
                            <tr>
                                <th scope="row" className={`${th} font-bold text-slate-900`}>Adaptation course (Anpassungslehrgang)</th>
                                <td className={th}>A course that closes the differences found in your training</td>
                                <td className={th}>At most 3 years</td>
                            </tr>
                        </tbody>
                    </TableWrap>
                </GuideSection>

                <GuideSection title="How Medcity Study Abroad can help, and what we do not do" className={GUIDE_SECTION_SURFACE}>
                    <Prose>
                        <p>
                            Visas for work or recognition are outside what Medcity Study Abroad does. For those, use the official recognition portal, the Make it in Germany nursing page and the German Missions in India, or the free advice of the Service Center for Professional Recognition.
                        </p>
                    </Prose>
                    <PointList
                        items={[
                            "Guiding applications to study routes for nurses, such as the MSc on our UK nursing pathway.",
                            "Guiding applications to nursing Ausbildung in Germany for students who are not yet qualified.",
                            "Pointing you to the official recognition portal and advice service for the recognition route.",
                        ]}
                    />
                    <Prose>
                        <p>
                            We do not give migration advice, offer jobs or placements, or promise a recognition result or a visa. Not qualified yet? Look at{" "}
                            <TextLink href="/study-in-germany/nursing-ausbildung">nursing Ausbildung in Germany</TextLink>, which starts after Class 12. You can also compare all{" "}
                            <TextLink href="/study-in-germany">Germany programmes</TextLink> or the{" "}
                            <TextLink href="/study-in-germany/weiterbildung">Weiterbildung route</TextLink>.
                        </p>
                    </Prose>
                </GuideSection>

                <FaqList path={PATH} faqs={FAQS} schema={false} title="Nursing in Germany: frequently asked questions" />

                <OfficialSources links={SOURCES} intro="Rules and fees change. These are the official pages behind this guide, checked on 24 October 2026." />

                <RelatedLinks
                    links={[
                        { href: "/study-abroad-for-nurses", title: "Study abroad for nurses", text: "Compare the UK, Ireland, Germany, Australia, New Zealand and Malta." },
                        { href: "/study-in-germany/nursing-ausbildung", title: "Nursing Ausbildung in Germany", text: "Paid nursing training for students after Class 12." },
                        { href: "/msc-nursing-in-uk", title: "MSc Nursing in the UK", text: "Courses and the Student visa for nurses." },
                        { href: "/placement-assistance-nursing", title: "UK nursing pathway", text: "The MSc pathway we support in the UK." },
                    ]}
                    className="my-15!"
                />

                <ContactBand />
            </div>
        </div>
    );
}
