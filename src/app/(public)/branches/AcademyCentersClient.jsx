"use client";

import {
  useMemo,
  useState,
} from "react";

import AcademyCentersHeader from "./components/AcademyCentersHeader";
import BackgroundDecorations from "./components/BackgroundDecorations";
import BranchControls from "./components/BranchControls";
import BranchGrid from "./components/BranchGrid";
import BranchesFAQ from "./components/BranchesFAQ";

const INITIAL_VISIBLE = 6;
const LOAD_COUNT = 3;

// intro, beforeFaq and afterFaq are server-rendered sections from page.jsx.
export default function AcademyCentersClient({
  centers = [],
  intro = null,
  beforeFaq = null,
  afterFaq = null,
}) {
  const safeCenters = useMemo(
    () =>
      Array.isArray(centers)
        ? centers
        : [],
    [centers]
  );

  const [
    visibleCount,
    setVisibleCount,
  ] = useState(
    Math.min(
      INITIAL_VISIBLE,
      safeCenters.length
    )
  );

  const displayedCenters = useMemo(
    () =>
      safeCenters.slice(
        0,
        visibleCount
      ),
    [
      safeCenters,
      visibleCount,
    ]
  );

  const hasMore =
    visibleCount <
    safeCenters.length;

  const canHideRows =
    visibleCount >
    INITIAL_VISIBLE;

  const handleShowMore = () => {
    setVisibleCount(
      (currentCount) =>
        Math.min(
          currentCount +
            LOAD_COUNT,
          safeCenters.length
        )
    );
  };

  const handleHidePrevious = () => {
    setVisibleCount(
      (currentCount) =>
        Math.max(
          currentCount -
            LOAD_COUNT,
          Math.min(
            INITIAL_VISIBLE,
            safeCenters.length
          )
        )
    );

    window.requestAnimationFrame(
      () => {
        document
          .getElementById(
            "medcity-study-abroad-branches"
          )
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
      }
    );
  };

  return (
    <>
      <section
        id="medcity-study-abroad-branches"
        aria-labelledby="branches-heading"
        className="relative isolate mx-auto mb-10 w-full overflow-hidden bg-gradient-to-b from-white via-[#fffafd] to-white scroll-mt-28"
      >
        <BackgroundDecorations />

        <div className="relative z-10 mx-auto w-full">
          <AcademyCentersHeader
            totalBranches={
              safeCenters.length
            }
          />

          {intro}

          <BranchGrid
            centers={
              displayedCenters
            }
          />

          <BranchControls
            hasMore={hasMore}
            canHideRows={
              canHideRows
            }
            onShowMore={
              handleShowMore
            }
            onHidePrevious={
              handleHidePrevious
            }
          />

          {!hasMore &&
            safeCenters.length >
              0 && (
              <p
                role="status"
                aria-live="polite"
                className="mt-5 text-center text-sm font-medium text-slate-500"
              >
                All{" "}
                {
                  safeCenters.length
                }{" "}
                Medcity Study Abroad
                branches are
                displayed.
              </p>
            )}
        </div>
      </section>

      {beforeFaq}

      <BranchesFAQ />

      {afterFaq}
    </>
  );
}