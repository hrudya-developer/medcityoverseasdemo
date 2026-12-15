import CoursesAtMedcity from "@/components/home/courses-at-medcity/CoursesAtMedcity";
import GuideLinks, { GUIDES } from "@/components/landing/GuideLinks";
import OfficialSources from "@/components/seo/OfficialSources";
import QuestionAnswer from "@/components/seo/QuestionAnswer";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Languages,
  MonitorPlay,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { applySeoOverrides, withPageSeoFaqs } from "@/lib/pageSeo";
import { faqPageNode, jsonLdString } from "@/lib/seoSchema";
import CoursesAtMedcityFAQ, {
  COURSE_FAQS,
} from "./CoursesAtMedcityFAQ";
import CoursesAtMedcityPartners from "./CoursesAtMedcityPartners";
import styles from "./page.module.css";

const PAGE_PATH = "/courses-at-medcity";

const pageMetadata = {
  title: "Courses at Medcity International Academy",
  description:
    "Explore German A1-C2, IELTS, OET, PTE, NCLEX-RN, and Gulf nursing exam preparation courses at Medcity International Academy.",
  alternates: {
    canonical: PAGE_PATH,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [faqPageNode(PAGE_PATH, COURSE_FAQS, "courses-at-medcity-faq")],
};

const relatedGuides = [
  { href: "/popular-courses", label: "Explore popular study abroad courses" },
  GUIDES.nursingAusbildung,
  GUIDES.nurses,
  { href: "/contact-us", label: "Talk to our counsellors" },
];

const officialSources = [
  {
    label: "Goethe-Institut",
    href: "https://www.goethe.de/en/",
    note: "Official information about German language learning and examinations.",
  },
  {
    label: "IELTS",
    href: "https://ielts.org/take-a-test",
    note: "Check official IELTS test formats and candidate information.",
  },
  {
    label: "OET",
    href: "https://oet.com/",
    note: "Official test information for healthcare professionals.",
  },
  {
    label: "Pearson PTE",
    href: "https://www.pearsonpte.com/",
    note: "Check official PTE test information and requirements.",
  },
  {
    label: "NCLEX",
    href: "https://www.nclex.com/",
    note: "Official NCLEX exam, registration, and candidate information.",
  },
  {
    label: "Dubai Health Authority",
    href: "https://www.dha.gov.ae/",
    note: "Check current healthcare professional licensing guidance for Dubai.",
  },
  {
    label: "UAE Ministry of Health and Prevention",
    href: "https://mohap.gov.ae/en/",
    note: "Official UAE health services and professional licensing information.",
  },
  {
    label: "Department of Health - Abu Dhabi",
    href: "https://www.doh.gov.ae/en/",
    note: "Check current healthcare professional requirements for Abu Dhabi.",
  },
  {
    label: "Prometric",
    href: "https://www.prometric.com/",
    note: "Official information about exams delivered through Prometric.",
  },
];

export async function generateMetadata() {
  return applySeoOverrides(pageMetadata);
}

export default async function CoursesAtMedcityPage() {
  const faqStructuredData = await withPageSeoFaqs(structuredData);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(faqStructuredData),
        }}
      />
      <section
        aria-labelledby="academy-hero-title"
        className={styles.heroSection}
      >
        <div className={styles.heroShell}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className={styles.heroEyebrow}>
                <GraduationCap aria-hidden="true" size={16} />
                Medcity International Academy
              </span>

              <p className={styles.heroKicker}>
                Learn <span>·</span> Prepare <span>·</span> Excel
              </p>

              <h1 id="academy-hero-title" className={styles.heroTitle}>
                Build skills.
                <span>Open doors.</span>
              </h1>

              <p className={styles.heroDescription}>
                Get focused preparation for German, IELTS, OET, PTE, NCLEX-RN,
                and Gulf nursing exams, with a clear next step for your goals.
              </p>

              <div className={styles.heroActions}>
                <a href="#courses-at-medcity" className={styles.primaryAction}>
                  Explore courses
                  <ArrowRight aria-hidden="true" size={17} />
                </a>
                <a
                  href="https://medcityacademy.com/courses/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.secondaryAction}
                >
                  Visit the academy
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              </div>

              <div
                aria-label="Academy program highlights"
                className={styles.heroStats}
              >
                <div className={styles.heroStat}>
                  <strong>06</strong>
                  <span>focused programs</span>
                </div>
                <div className={styles.heroStat}>
                  <strong>A1–C2</strong>
                  <span>German levels</span>
                </div>
                <div className={styles.heroStat}>
                  <strong>03</strong>
                  <span>steps to progress</span>
                </div>
              </div>
            </div>

            <div className={styles.heroVisual}>
              <div className={styles.visualHeader}>
                <div>
                  <p>Your learning map</p>
                  <h3 className="font-bold text-logoYellow">Choose your next step.</h3>
                </div>
                <span className={styles.visualSparkle} aria-hidden="true">
                  <Sparkles size={20} />
                </span>
              </div>

              <div className={styles.programGrid}>
                <article className={styles.languageCard}>
                  <div className={styles.programMeta}>
                    <span className={styles.programIcon}>
                      <Languages aria-hidden="true" size={18} />
                    </span>
                    <span>01 / LANGUAGE</span>
                  </div>

                  <div className={styles.languageContent}>
                    <div className={styles.languageCopy}>
                      <p>Build your foundation</p>
                      <h4 className="font-black">German A1–C2</h4>
                      <span>Move up a level with a plan that fits you.</span>
                    </div>
                    <div
                      className={styles.levelTrack}
                      aria-label="German levels from A1 to C2"
                    >
                      <span>A1</span>
                      <i aria-hidden="true" />
                      <span>A2</span>
                      <i aria-hidden="true" />
                      <span>B1</span>
                      <i aria-hidden="true" />
                      <span>C2</span>
                    </div>
                  </div>
                  <span className={styles.languageWatermark} aria-hidden="true">
                    A1 → C2
                  </span>
                </article>

                <article className={`${styles.programTile} ${styles.examTile}`}>
                  <span className={styles.tileIcon}>
                    <MonitorPlay aria-hidden="true" size={19} />
                  </span>
                  <span className={styles.tileNumber}>02 / EXAM READY</span>
                  <h3>Language tests</h3>
                  <p>IELTS <span>·</span> OET <span>·</span> PTE</p>
                  <ArrowUpRight
                    aria-hidden="true"
                    className={styles.tileArrow}
                    size={18}
                  />
                </article>

                <article className={`${styles.programTile} ${styles.nursingTile}`}>
                  <span className={styles.tileIcon}>
                    <Stethoscope aria-hidden="true" size={19} />
                  </span>
                  <span className={styles.tileNumber}>03 / HEALTHCARE</span>
                  <h3>Nursing exams</h3>
                  <p>NCLEX-RN <span>·</span> Gulf nursing</p>
                  <ArrowUpRight
                    aria-hidden="true"
                    className={styles.tileArrow}
                    size={18}
                  />
                </article>
              </div>

              <div className={styles.visualFooter}>
                <span className={styles.footerDot} aria-hidden="true" />
                One focused next step at a time
                <GraduationCap aria-hidden="true" size={17} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CoursesAtMedcity editorialLayout />
      <CoursesAtMedcityPartners />

      <QuestionAnswer
        eyebrow="Choosing an academy course"
        question="Which Medcity Academy course fits your goal?"
        answer="Start with the language level or exam you need. Medcity International Academy lists German A1-C2, IELTS, OET, PTE, NCLEX-RN, and Gulf nursing exam preparation. Compare the course with your current level, career plan, and the requirements of the exam or regulator you are preparing for."
        points={[
          {
            title: "Language learning and tests",
            text: "German A1-C2, IELTS, OET, and PTE preparation.",
          },
          {
            title: "Healthcare exams",
            text: "NCLEX-RN and Gulf nursing exam preparation.",
          },
          {
            title: "Check official requirements",
            text: "Exam eligibility and registration rules depend on the exam provider or regulator.",
          },
        ]}
      />

      <CoursesAtMedcityFAQ />

      <GuideLinks
        title="Related study guides"
        links={relatedGuides}
      />

      <OfficialSources
        title="Official exam and regulator information"
        intro="Exam formats, eligibility, and licensing rules can change. Check these official exam-provider and health-regulator websites for current requirements."
        links={officialSources}
        className="mb-12"
      />
    </>
  );
}
