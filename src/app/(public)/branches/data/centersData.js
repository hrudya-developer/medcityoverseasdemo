import calicutImage from "../images/medcity-calicut.webp";
import kanjikuzhyImage from "../images/medcity-kanjikuzhy.webp";
import kannurImage from "../images/medcity-kannur.webp";
import kattappanaImage from "../images/medcity-kattappana.webp";
import kochiImage from "../images/medcity-kochi.webp";
import kollamImage from "../images/medcity-kollam.webp";
import kothamangalamImage from "../images/medcity-kothamangalam.webp";
import kottayamImage from "../images/medcity-kottayam.webp";
import mangaloreImage from "../images/medcity-mangalore.webp";
import mavelikkaraImage from "../images/medcity-mavelikkara.webp";
import muvattupuzhaImage from "../images/medcity-muvattupuzha.webp";
import palaImage from "../images/medcity-pala.webp";
import pala2Image from "../images/medcity-pala2.webp";
import thiruvallaChandrimaImage from "../images/medcity-thiruvalla-chandrima.webp";
import thiruvallaKsrtcImage from "../images/medcity-thiruvalla-ksrtc.webp";
import thodupuzhaImage from "../images/medcity-thodupuzha.webp";
import thrissurImage from "../images/medcity-thrissur.webp";
import tvmImage from "../images/medcity-tvm.webp";

/* =========================================================
   TEXT HELPERS
========================================================= */

function cleanText(value = "") {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim();
}

function getLocation(center) {
  return cleanText(
    center?.seoLocation ||
      center?.city ||
      center?.district ||
      ""
  );
}

/* =========================================================
   SEO TITLE
========================================================= */

function buildSeoTitle(center) {
  const location =
    getLocation(center);

  if (center?.seoTitle) {
    return cleanText(
      center.seoTitle
    );
  }

  return `Study Abroad Consultants in ${location}`;
}

/* =========================================================
   SEO DESCRIPTION
========================================================= */

function buildSeoDescription(
  center
) {
  const location =
    getLocation(center);

  if (center?.seoDescription) {
    return cleanText(
      center.seoDescription
    );
  }

  return cleanText(
    `Visit Medcity Study Abroad ${location} for expert study abroad counselling, overseas university admissions, course and university selection, application support, student visa guidance and pre-departure assistance.`
  );
}

/* =========================================================
   IMAGE ALT
========================================================= */

function buildImageAlt(center) {
  const location =
    getLocation(center);

  return cleanText(
    center?.imageAlt ||
      `${center?.name} study abroad consultants in ${location}, ${center?.state || "India"}`
  );
}

const branchAboutCopy = {
  "medcity-thiruvalla-ksrtc": {
    heading:
      "Study Abroad Consultants in Thiruvalla, Pathanamthitta",
    coverage:
      "Students from Thiruvalla, across Pathanamthitta district, and nearby areas can visit our branch for one-to-one counselling and step-by-step support from course selection to pre-departure preparation.",
  },
  "medcity-kottayam": {
    heading:
      "Study Abroad Consultants in Kottayam",
    coverage:
      "Students from Kottayam and nearby areas can visit our branch for one-to-one counselling and step-by-step support from course selection to pre-departure preparation.",
  },
  "medcity-kollam": {
    heading:
      "Study Abroad Consultants in Kollam",
    coverage:
      "Students from Kollam and nearby areas can visit our branch for one-to-one counselling and step-by-step support from course selection to pre-departure preparation.",
  },
  "medcity-kannur": {
    heading:
      "Study Abroad Consultants in Kannur",
    coverage:
      "Students from Kannur and nearby areas can visit our branch for one-to-one counselling and step-by-step support from course selection to pre-departure preparation.",
  },
  "medcity-kochi": {
    heading:
      "Study Abroad Consultants in Kochi, Ernakulam",
    coverage:
      "Students from Kochi, Ernakulam and nearby areas can visit our branch for one-to-one counselling and step-by-step support from course selection to pre-departure preparation.",
  },
  "medcity-trivandrum": {
    heading:
      "Study Abroad Consultants in Trivandrum, Thiruvananthapuram",
    coverage:
      "Students from Trivandrum, Thiruvananthapuram and nearby areas can visit our branch for one-to-one counselling and step-by-step support from course selection to pre-departure preparation.",
  },
  "medcity-kanjikuzhi": {
    heading:
      "Study Abroad Consultants in Kanjikuzhi, Kottayam",
    coverage:
      "Students from Kanjikuzhi, Kottayam and nearby areas can visit our branch for one-to-one counselling and step-by-step support, from course selection and university applications to pre-departure preparation.",
  },
  "medcity-thrissur": {
    heading:
      "Study Abroad Consultants in Thrissur",
    coverage:
      "Students from Thrissur and nearby areas can visit our branch for one-to-one counselling and step-by-step support, from course selection and university applications to pre-departure preparation.",
  },
  "medcity-pala": {
    heading:
      "Study Abroad Consultants in Pala, Kottayam",
    coverage:
      "Students from Pala, Kottayam and nearby areas can visit our branch for one-to-one counselling and step-by-step support, from course selection and university applications to pre-departure preparation.",
  },
  "medcity-mavelikkara": {
    heading:
      "Study Abroad Consultants in Mavelikkara, Alappuzha",
    coverage:
      "Students from Mavelikkara, Alappuzha and nearby areas can visit our branch for one-to-one counselling and step-by-step support, from course selection and university applications to pre-departure preparation.",
  },
  "medcity-mangalore": {
    heading:
      "Study Abroad Consultants in Mangalore, Dakshina Kannada",
    coverage:
      "Students from Mangalore, Dakshina Kannada and nearby areas can visit our branch for one-to-one counselling and step-by-step support, from course selection and university applications to pre-departure preparation.",
  },
  "medcity-thiruvalla-chandrima": {
    heading:
      "Study Abroad Consultants in Thiruvalla, Pathanamthitta",
    coverage:
      "Students from Thiruvalla, Pathanamthitta and nearby areas can visit our branch for one-to-one counselling and step-by-step support, from course selection and university applications to pre-departure preparation.",
  },
  "medcity-thodupuzha": {
    heading:
      "Study Abroad Consultants in Thodupuzha, Idukki",
    coverage:
      "Students from Thodupuzha, Idukki and nearby areas can visit our branch for one-to-one counselling and step-by-step support, from course selection and university applications to pre-departure preparation.",
  },
  "medcity-kattappana": {
    heading:
      "Study Abroad Consultants in Kattappana, Idukki",
    coverage:
      "Students from Kattappana, Idukki and nearby areas can visit our branch for one-to-one counselling and step-by-step support, from course selection and university applications to pre-departure preparation.",
  },
  "medcity-calicut": {
    heading:
      "Study Abroad Consultants in Kozhikode (Calicut)",
    coverage:
      "Students from Kozhikode and nearby areas can visit our branch for one-to-one counselling and step-by-step support, from course selection and university applications to pre-departure preparation.",
  },
  "medcity-muvattupuzha": {
    heading:
      "Study Abroad Consultants in Muvattupuzha, Ernakulam",
    coverage:
      "Students from Muvattupuzha, Ernakulam and nearby areas can visit our branch for one-to-one counselling and step-by-step support, from course selection and university applications to pre-departure preparation.",
  },
  "medcity-kothamangalam": {
    heading:
      "Study Abroad Consultants in Kothamangalam, Ernakulam",
    coverage:
      "Students from Kothamangalam, Ernakulam and nearby areas can visit our branch for one-to-one counselling and step-by-step support, from course selection and university applications to pre-departure preparation.",
  },
  "medcity-pala-2": {
    heading:
      "Study Abroad Consultants in Pala, Kottayam",
    coverage:
      "Students from Pala, Kottayam and nearby areas can visit our branch for one-to-one counselling and step-by-step support, from course selection and university applications to pre-departure preparation.",
  },
};

function buildBranchAbout(center) {
  const location =
    getLocation(center);

  const copy =
    branchAboutCopy[center.slug];

  const introduction =
    center.slug ===
    "medcity-thiruvalla-ksrtc"
      ? `Medcity Study Abroad ${location} provides personalised guidance to students planning to pursue higher education abroad. Our counsellors help you choose the right course and university based on your academic background, career goals, budget and preferred study destination. We also provide support with university applications, documentation, scholarships and student visa guidance throughout the admission process.`
      : `Medcity Study Abroad ${location} provides personalised guidance to students planning to pursue higher education abroad. Our counsellors help students choose the right course and university based on their academic background, career goals, budget and preferred study destination. We also assist with university applications, documentation, scholarships and student visa guidance throughout the admission journey.`;

  return {
    heading:
      copy?.heading ||
      `Study Abroad Consultants in ${location}`,
    introduction,
    coverage:
      copy?.coverage ||
      `Students from ${center.city}, ${center.district} and nearby areas can visit our branch for one-to-one counselling and step-by-step support, from course selection and university applications to pre-departure preparation.`,
  };
}

/* =========================================================
   BRANCH FAQS
   EXACTLY 6 FAQS PER BRANCH
========================================================= */

function buildBranchFaqs(center) {
  const location =
    getLocation(center);

  const branchName =
    center?.name ||
    `Medcity ${location}`;

  const district =
    cleanText(
      center?.district
    );

  const state =
    cleanText(
      center?.state
    );

  const phone =
    Array.isArray(
      center?.phones
    )
      ? center.phones[0]
      : "";

  const destinationText =
    "Germany, the UK, Australia, Canada, Ireland, New Zealand and other popular international study destinations";

  return [
    {
      question:
        `Which study abroad consultancy can I visit in ${location}?`,

      answer:
        `${branchName} provides personalised study abroad counselling for students in ${location}${district && district !== location ? ` and nearby areas of ${district}` : ""}. Students can get support with course selection, university shortlisting, overseas applications, student visa guidance and pre-departure planning. IELTS, OET and German classes are available at Medcity International Academy.`,
    },

    {
      question:
        `What study abroad services are available at Medcity Study Abroad ${location}?`,

      answer:
        `Medcity Study Abroad ${location} supports students with study abroad counselling, course and university selection, application assistance, admission guidance, student visa support and pre-departure guidance based on the student's academic profile and overseas education goals. IELTS, OET and German classes are available at Medcity International Academy.`,
    },

    {
      question:
        `Which countries can students apply to through Medcity Study Abroad ${location}?`,

      answer:
        `Students visiting Medcity Study Abroad ${location} can explore study opportunities in ${destinationText}. Suitable destinations, universities and courses are recommended according to academic qualifications, career plans, budget and admission eligibility.`,
    },

    {
      question:
        `Does Medcity Study Abroad ${location} provide student visa assistance?`,

      answer:
        `Yes. Medcity Study Abroad ${location} provides student visa guidance for eligible students, including support with visa documentation, application requirements, financial documentation guidance and preparation for the visa process of the selected study destination.`,
    },

    {
      question:
        `Can Medcity Study Abroad ${location} help me choose the right university and course?`,

      answer:
        `Yes. The counsellors at ${branchName} help students compare suitable universities, courses, entry requirements, tuition considerations and study destinations. The guidance is based on the student's academic background, interests and long-term career goals.`,
    },

    {
      question:
        `How can I contact Medcity Study Abroad ${location}?`,

      answer:
        `You can visit ${branchName} at ${center?.address || `${location}, ${state}`}.${phone ? ` You can also call ${phone}` : ""}${center?.email ? ` or email ${center.email}` : ""} to enquire about study abroad counselling, university applications and student visa guidance.`,
    },
  ];
}

/* =========================================================
   ADD SEO + FAQ DATA
========================================================= */

function prepareCenter(center) {
  return {
    ...center,

    aboutContent:
      buildBranchAbout(center),

    seoTitle:
      buildSeoTitle(center),

    seoDescription:
      buildSeoDescription(
        center
      ),

    imageAlt:
      buildImageAlt(center),

    faqs:
      buildBranchFaqs(center),
  };
}

/* =========================================================
   RAW BRANCH DATA
========================================================= */

const rawCenters = [
  {
    id: 1,

    name:
      "Medcity Thiruvalla - KSRTC",

    city:
      "Thiruvalla",

    seoLocation:
      "Thiruvalla",

    district:
      "Pathanamthitta",

    state:
      "Kerala",

    postalCode:
      "689101",

    slug:
      "medcity-thiruvalla-ksrtc",

    seoTitle:
      "Study Abroad Consultants in Thiruvalla",

    seoDescription:
      "Visit Medcity Study Abroad Thiruvalla KSRTC for study abroad counselling, university applications, course selection and student visa guidance.",

    image:
      thiruvallaKsrtcImage,

    address:
      "3rd Floor, KSRTC Bus Terminal Complex, Thiruvalla, Kerala 689101",

    phones: [
      "+91 70348 09999",
    ],

    email:
      "medcitythiruvalla@miak.in",
  },

  {
    id: 2,

    name:
      "Medcity Kottayam",

    city:
      "Kottayam",

    district:
      "Kottayam",

    state:
      "Kerala",

    postalCode:
      "686002",

    slug:
      "medcity-kottayam",

    seoTitle:
      "Study Abroad Consultants in Kottayam",

    seoDescription:
      "Visit Medcity Study Abroad Kottayam for expert study abroad counselling, university and course selection, overseas applications and student visa guidance.",

    image:
      kottayamImage,

    address:
      "Medcity Complex, Near Collectorate Junction, Kottayam, Kerala 686002",

    phones: [
      "+91 80865 19999",
    ],

    email:
      "medcitykottayam@miak.in",
  },

  {
    id: 3,

    name:
      "Medcity Kollam",

    city:
      "Kollam",

    district:
      "Kollam",

    state:
      "Kerala",

    postalCode:
      "691008",

    slug:
      "medcity-kollam",

    seoTitle:
      "Study Abroad Consultants in Kollam",

    seoDescription:
      "Connect with Medcity Study Abroad Kollam for expert study abroad counselling, international university applications, course selection and student visa guidance.",

    image:
      kollamImage,

    address:
      "3rd Floor, Arpan Tower, Prathibha Junction, Kadappakkada, Kollam 691008",

    phones: [
      "+91 85929 49111",
      "+91 85929 49222",
    ],

    email:
      "medcitykollam@miak.in",
  },

  {
    id: 4,

    name:
      "Medcity Kannur",

    city:
      "Kannur",

    district:
      "Kannur",

    state:
      "Kerala",

    postalCode:
      "670004",

    slug:
      "medcity-kannur",

    seoTitle:
      "Study Abroad Consultants in Kannur",

    seoDescription:
      "Visit Medcity Study Abroad Kannur for expert study abroad counselling, university admissions, course selection and student visa guidance.",

    image:
      kannurImage,

    address:
      "Chettipeedika, Kannur, Puzhathi, Kerala 670004",

    phones: [
      "+91 80867 76222",
      "+91 99619 19293",
    ],

    email:
      "info@miak.in",
  },

  {
    id: 5,

    name:
      "Medcity Kochi",

    city:
      "Kochi",

    district:
      "Ernakulam",

    state:
      "Kerala",

    postalCode:
      "682021",

    slug:
      "medcity-kochi",

    seoTitle:
      "Study Abroad Consultants in Kochi",

    seoDescription:
      "Visit Medcity Study Abroad Kochi for expert study abroad counselling, overseas university admissions, course selection, applications and student visa guidance.",

    image:
      kochiImage,

    address:
      "Civil Line Road, Chembumukku, Ernakulam, Kerala 682021",

    phones: [
      "+91 90480 59999",
    ],

    email:
      "medcitykochi@miak.in",
  },

  {
    id: 6,

    name:
      "Medcity Trivandrum",

    city:
      "Thiruvananthapuram",

    seoLocation:
      "Trivandrum",

    district:
      "Thiruvananthapuram",

    state:
      "Kerala",

    postalCode:
      "695001",

    slug:
      "medcity-trivandrum",

    seoTitle:
      "Study Abroad Consultants in Trivandrum",

    seoDescription:
      "Visit Medcity Study Abroad Trivandrum for expert overseas education counselling, university applications, course selection and student visa guidance.",

    image:
      tvmImage,

    address:
      "1st Floor, Axis Tower, SS Kovil Road, Thampanoor, Thiruvananthapuram 695001",

    phones: [
      "+91 80867 29999",
      "+91 85990 29999",
    ],

    email:
      "medcitytvm@miak.in",
  },

  {
    id: 7,

    name:
      "Medcity Kanjikuzhi",

    city:
      "Kanjikuzhi",

    district:
      "Kottayam",

    state:
      "Kerala",

    postalCode:
      "686004",

    slug:
      "medcity-kanjikuzhi",

    seoTitle:
      "Study Abroad Consultants in Kanjikuzhi",

    seoDescription:
      "Visit Medcity Study Abroad Kanjikuzhi for expert study abroad counselling, overseas university applications, course guidance and student visa support.",

    image:
      kanjikuzhyImage,

    address:
      "Kosamattam Arcade, Kanjikuzhi, Kottayam, Kerala 686004",

    phones: [
      "+91 97457 39999",
    ],

    email:
      "medcitykanjikuzhi@miak.in",
  },

  {
    id: 8,

    name:
      "Medcity Thrissur",

    city:
      "Thrissur",

    district:
      "Thrissur",

    state:
      "Kerala",

    postalCode:
      "680001",

    slug:
      "medcity-thrissur",

    seoTitle:
      "Study Abroad Consultants in Thrissur",

    seoDescription:
      "Visit Medcity Study Abroad Thrissur for expert study abroad counselling, university admissions, course selection, applications and student visa guidance.",

    image:
      thrissurImage,

    address:
      "Perinchery's Building, Round North, Thrissur, Kerala 680001",

    phones: [
      "+91 96050 03311",
      "+91 90729 59999",
    ],

    email:
      "medcitythrissur@miak.in",
  },

  {
    id: 9,

    name:
      "Medcity Pala",

    city:
      "Pala",

    district:
      "Kottayam",

    state:
      "Kerala",

    postalCode:
      "686575",

    slug:
      "medcity-pala",

    seoTitle:
      "Study Abroad Consultants in Pala",

    seoDescription:
      "Visit Medcity Study Abroad Pala for expert study abroad counselling, overseas university admissions, course selection and student visa support.",

    image:
      palaImage,

    address:
      "2nd Floor, Christuraj Grande, Kottaramattom Bus Stand, Pala 686575",

    phones: [
      "+91 75938 93333",
      "+91 85920 72222",
    ],

    email:
      "medcitypala@miak.in",
  },

  {
    id: 10,

    name:
      "Medcity Mavelikkara",

    city:
      "Mavelikkara",

    district:
      "Alappuzha",

    state:
      "Kerala",

    postalCode:
      "690101",

    slug:
      "medcity-mavelikkara",

    seoTitle:
      "Study Abroad Consultants in Mavelikkara",

    seoDescription:
      "Visit Medcity Study Abroad Mavelikkara for expert study abroad counselling, overseas university applications, course selection and student visa guidance.",

    image:
      mavelikkaraImage,

    address:
      "Koippallil Arcade, Puthiyakavu, Mavelikkara, Kerala 690101",

    phones: [
      "+91 96451 59999",
      "+91 96452 59999",
    ],

    email:
      "medcitymavelikkara@miak.in",
  },

  {
    id: 11,

    name:
      "Medcity Mangalore",

    city:
      "Mangalore",

    district:
      "Dakshina Kannada",

    state:
      "Karnataka",

    slug:
      "medcity-mangalore",

    seoTitle:
      "Study Abroad Consultants in Mangalore",

    seoDescription:
      "Visit Medcity Study Abroad Mangalore for expert study abroad counselling, international university applications, course selection and student visa guidance.",

    image:
      mangaloreImage,

    address:
      "GA Complex, Near Omega Hospital, Kankanady, Mangalore, Karnataka",

    phones: [
      "+91 82424 38700",
      "+91 74060 69999",
    ],

    email:
      "mangalore@miak.in",
  },

  {
    id: 12,

    name:
      "Medcity Thiruvalla - Chandrima",

    city:
      "Thiruvalla",

    seoLocation:
      "Thiruvalla",

    district:
      "Pathanamthitta",

    state:
      "Kerala",

    postalCode:
      "689101",

    slug:
      "medcity-thiruvalla-chandrima",

    seoTitle:
      "Chandrima Thiruvalla Study Abroad Consultants",

    seoDescription:
      "Visit Medcity Study Abroad Chandrima branch in Thiruvalla for expert study abroad counselling, university applications, course selection and student visa guidance.",

    image:
      thiruvallaChandrimaImage,

    address:
      "Chandrima Building, Near Cross Junction, M.C. Road, Thiruvalla 689101",

    phones: [
      "+91 80863 59999",
    ],

    email:
      "medcitythiruvallachandrima@miak.in",
  },

  {
    id: 13,

    name:
      "Medcity Thodupuzha",

    city:
      "Thodupuzha",

    district:
      "Idukki",

    state:
      "Kerala",

    postalCode:
      "685584",

    slug:
      "medcity-thodupuzha",

    seoTitle:
      "Study Abroad Consultants in Thodupuzha",

    seoDescription:
      "Visit Medcity Study Abroad Thodupuzha for expert study abroad counselling, overseas university applications, course selection and student visa guidance.",

    image:
      thodupuzhaImage,

    address:
      "Pulimoottil Plaza, Opposite Town Church, Thodupuzha, Kerala 685584",

    phones: [
      "+91 96458 19999",
      "+91 80862 69999",
    ],

    email:
      "medcitythodupuzha@miak.in",
  },

  {
    id: 14,

    name:
      "Medcity Kattappana",

    city:
      "Kattappana",

    district:
      "Idukki",

    state:
      "Kerala",

    postalCode:
      "685508",

    slug:
      "medcity-kattappana",

    seoTitle:
      "Study Abroad Consultants in Kattappana",

    seoDescription:
      "Visit Medcity Study Abroad Kattappana for expert study abroad counselling, overseas education guidance, university applications and student visa support.",

    image:
      kattappanaImage,

    address:
      "Near Co-operative Hospital, New Bus Stand Road, Kattappana 685508",

    phones: [
      "+91 89434 83333",
      "+91 97455 13333",
    ],

    email:
      "medcitykattappana@miak.in",
  },

  {
    id: 15,

    name:
      "Medcity Calicut",

    city:
      "Kozhikode",

    seoLocation:
      "Calicut",

    district:
      "Kozhikode",

    state:
      "Kerala",

    postalCode:
      "673011",

    slug:
      "medcity-calicut",

    seoTitle:
      "Study Abroad Consultants in Calicut",

    seoDescription:
      "Visit Medcity Study Abroad Calicut for expert study abroad counselling, university admissions, course selection, overseas applications and student visa guidance.",

    image:
      calicutImage,

    address:
      "Kadooli Tower, Kannur Road, West Nadakkavu, Kozhikode 673011",

    phones: [
      "+91 75938 29999",
    ],

    email:
      "medcitycalicut@miak.in",
  },

  {
    id: 16,

    name:
      "Medcity Muvattupuzha",

    city:
      "Muvattupuzha",

    district:
      "Ernakulam",

    state:
      "Kerala",

    postalCode:
      "686661",

    slug:
      "medcity-muvattupuzha",

    seoTitle:
      "Study Abroad Consultants in Muvattupuzha",

    seoDescription:
      "Visit Medcity Study Abroad Muvattupuzha for expert study abroad counselling, overseas university applications, course selection and student visa guidance.",

    image:
      muvattupuzhaImage,

    address:
      "Aramana Junction, Near Grand Centre Mall, Muvattupuzha 686661",

    phones: [
      "+91 89437 49999",
      "+91 75920 78888",
    ],

    email:
      "medcitymuvattupuzha@miak.in",
  },

  {
    id: 17,

    name:
      "Medcity Kothamangalam",

    city:
      "Kothamangalam",

    district:
      "Ernakulam",

    state:
      "Kerala",

    postalCode:
      "686691",

    slug:
      "medcity-kothamangalam",

    seoTitle:
      "Study Abroad Consultants in Kothamangalam",

    seoDescription:
      "Visit Medcity Study Abroad Kothamangalam for expert study abroad counselling, overseas university applications, course selection and student visa support.",

    image:
      kothamangalamImage,

    address:
      "PMS Building, Near Ann Theatre, Kothamangalam, Kerala 686691",

    phones: [
      "+91 98462 54222",
      "+91 98462 54333",
    ],

    email:
      "medcitykothamangalam@miak.in",
  },

  {
    id: 18,

    name:
      "Medcity Pala - Branch 2",

    city:
      "Pala",

    seoLocation:
      "Pala",

    district:
      "Kottayam",

    state:
      "Kerala",

    slug:
      "medcity-pala-2",

    seoTitle:
      "Study Abroad Consultants in Pala - Branch 2",

    seoDescription:
      "Visit Medcity Study Abroad Pala Branch 2 for expert study abroad counselling, overseas university applications, course selection and student visa guidance.",

    image:
      pala2Image,

    address:
      "Century Vee Tee Arcade, Next to Private Bus Stand, Kottaramattom, Pala",

    phones: [
      "+91 89432 80666",
    ],

    email:
      "medcitypala1@miak.in",
  },
];

/* =========================================================
   PREPARED CENTERS

   Every center automatically receives:
   - seoTitle
   - seoDescription
   - imageAlt
   - exactly 6 FAQs
========================================================= */

export const centers =
  rawCenters.map(
    prepareCenter
  );

/* =========================================================
   GET CENTER BY SLUG
========================================================= */

export function getCenterBySlug(
  slug
) {
  if (!slug) {
    return null;
  }

  const normalizedSlug =
    String(slug)
      .trim()
      .toLowerCase();

  return (
    centers.find(
      (center) =>
        center.slug ===
        normalizedSlug
    ) || null
  );
}

/* =========================================================
   GET CENTER BY ID
========================================================= */

export function getCenterById(
  id
) {
  if (!id) {
    return null;
  }

  return (
    centers.find(
      (center) =>
        String(center.id) ===
        String(id)
    ) || null
  );
}

/* =========================================================
   SEO LOCATION
========================================================= */

export function getCenterSeoLocation(
  center
) {
  return getLocation(center);
}

/* =========================================================
   PUBLIC CENTER URL
========================================================= */

export function getCenterUrl(
  center
) {
  if (!center?.slug) {
    return "/branches";
  }

  return `/branch/${center.slug}`;
}

/* =========================================================
   ABSOLUTE CENTER URL
========================================================= */

export function getCenterAbsoluteUrl(
  center
) {
  const SITE_URL =
    "https://medcityoverseas.com";

  if (!center?.slug) {
    return `${SITE_URL}/branches`;
  }

  return `${SITE_URL}/branch/${center.slug}`;
}