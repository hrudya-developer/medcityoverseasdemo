"use client";

import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  useMemo,
  useRef,
  useSyncExternalStore,
  useState,
} from "react";

import CourseCard from "./CourseCard";

function getCourseId(course) {
  return (
    course?.id ??
    course?.course_id ??
    course?.uc_id ??
    course?.c_id ??
    null
  );
}

const WIDE_SCREEN = "(min-width: 1024px)";

function subscribeToWideScreen(onChange) {
  const mediaQuery = window.matchMedia(WIDE_SCREEN);

  mediaQuery.addEventListener("change", onChange);

  return () => mediaQuery.removeEventListener("change", onChange);
}

function isWideScreen() {
  return window.matchMedia(WIDE_SCREEN).matches;
}

export default function CourseResults({
  courses = [],
  loading = false,
  error = "",
  keyword = "",
  idle = false,
}) {
  // The page belongs to one list of results: new courses or a new
  // keyword start again at page 1, and the page never passes the end.
  const [paging, setPaging] =
    useState({ page: 1, courses, keyword });

  // 4 results per page on wide screens, 2 on small ones.
  const isWide = useSyncExternalStore(
    subscribeToWideScreen,
    isWideScreen,
    () => false
  );

  const itemsPerPage = isWide ? 4 : 2;

  const resultsRef = useRef(null);

  const safeCourses = useMemo(
    () => (Array.isArray(courses) ? courses : []),
    [courses]
  );

  const totalCourses =
    safeCourses.length;

  const totalPages = Math.max(
    1,
    Math.ceil(
      totalCourses / itemsPerPage
    )
  );

  const samePaging =
    paging.courses === courses &&
    paging.keyword === keyword;

  const currentPage = Math.min(
    samePaging ? paging.page : 1,
    totalPages
  );

  const setCurrentPage = (page) =>
    setPaging({ page, courses, keyword });

  const paginatedCourses =
    useMemo(() => {
      const startIndex =
        (currentPage - 1) *
        itemsPerPage;

      return safeCourses.slice(
        startIndex,
        startIndex + itemsPerPage
      );
    }, [
      safeCourses,
      currentPage,
      itemsPerPage,
    ]);

  const startResult =
    totalCourses === 0
      ? 0
      : (currentPage - 1) *
          itemsPerPage +
        1;

  const endResult =
    Math.min(
      currentPage * itemsPerPage,
      totalCourses
    );

  function goToPage(page) {
    if (
      page < 1 ||
      page > totalPages ||
      page === currentPage
    ) {
      return;
    }

    setCurrentPage(page);

    requestAnimationFrame(() => {
      resultsRef.current
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    });
  }

  const pageNumbers =
    useMemo(() => {
      if (totalPages <= 5) {
        return Array.from(
          {
            length: totalPages,
          },
          (_, index) =>
            index + 1
        );
      }

      if (currentPage <= 3) {
        return [
          1,
          2,
          3,
          4,
          "...",
          totalPages,
        ];
      }

      if (
        currentPage >=
        totalPages - 2
      ) {
        return [
          1,
          "...",
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages,
        ];
      }

      return [
        1,
        "...",
        currentPage - 1,
        currentPage,
        currentPage + 1,
        "...",
        totalPages,
      ];
    }, [
      currentPage,
      totalPages,
    ]);

  return (
    <section
      ref={resultsRef}
      aria-label="Course results"
      className="min-w-0 scroll-mt-24"
    >
      {/* HEADER */}

      <div className="mb-5 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#c01f53] sm:text-xs">
            Search Results
          </p>

          <h2 className="mt-1 truncate text-xl font-black text-slate-950 sm:text-2xl">
            {keyword
              ? `Results for "${keyword}"`
              : "Available Courses"}
          </h2>
        </div>

        {!loading &&
          totalCourses > 0 && (
            <div className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-extrabold text-slate-500 shadow-sm sm:px-4 sm:py-2 sm:text-xs">
              <span className="text-[#c01f53]">
                {totalCourses}
              </span>{" "}
              found
            </div>
          )}
      </div>

      {/* LOADING */}

      {loading ? (
        <div className="rounded-[24px] border border-slate-100 bg-white px-5 py-14 text-center shadow-sm">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-[#c01f53]" />

          <p className="mt-4 text-sm font-bold text-slate-500">
            Searching courses...
          </p>
        </div>
      ) : error ? (
        <div className="rounded-[24px] border border-red-100 bg-red-50 px-5 py-14 text-center text-sm font-bold text-red-500">
          {typeof error === "string"
            ? error
            : "Unable to search courses."}
        </div>
      ) : totalCourses > 0 ? (
        <>
          {/* COURSE CARDS */}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:gap-5">
            {paginatedCourses.map(
              (course, index) => {
                const courseId =
                  getCourseId(
                    course
                  );

                return (
                  <CourseCard
                    key={
                      courseId ??
                      `${currentPage}-${index}`
                    }
                    course={course}
                  />
                );
              }
            )}
          </div>

          {/* PAGINATION */}

          {totalPages > 1 && (
            <div className="mt-7 overflow-hidden rounded-[22px] border border-slate-200/80 bg-white shadow-sm sm:rounded-[24px]">
              <div className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <div>
                  <p className="text-xs font-bold text-slate-700">
                    Showing{" "}
                    <span className="text-[#c01f53]">
                      {startResult}
                    </span>
                    {" to "}
                    <span className="text-[#c01f53]">
                      {endResult}
                    </span>{" "}
                    of {totalCourses}{" "}
                    courses
                  </p>

                  <p className="mt-0.5 text-[10px] font-medium text-slate-400">
                    Page {currentPage} of{" "}
                    {totalPages}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-1.5 sm:justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      goToPage(
                        currentPage - 1
                      )
                    }
                    disabled={
                      currentPage === 1
                    }
                    aria-label="Previous page"
                    className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-[#c01f53]/30 hover:text-[#c01f53] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronLeft
                      size={16}
                    />
                  </button>

                  <div className="flex items-center gap-1">
                    {pageNumbers.map(
                      (page, index) => {
                        if (
                          page ===
                          "..."
                        ) {
                          return (
                            <span
                              key={`ellipsis-${index}`}
                              className="flex h-9 min-w-6 items-center justify-center text-xs font-bold text-slate-400"
                            >
                              ···
                            </span>
                          );
                        }

                        const active =
                          currentPage ===
                          page;

                        return (
                          <button
                            key={page}
                            type="button"
                            onClick={() =>
                              goToPage(
                                page
                              )
                            }
                            className={`
                              h-9
                              min-w-9
                              rounded-xl
                              px-2
                              text-xs
                              font-extrabold
                              transition

                              ${
                                active
                                  ? `
                                      bg-[#c01f53]
                                      text-white
                                      shadow-[0_6px_16px_rgba(192,31,83,0.22)]
                                    `
                                  : `
                                      border
                                      border-slate-200
                                      bg-white
                                      text-slate-600
                                      hover:border-[#c01f53]/30
                                      hover:text-[#c01f53]
                                    `
                              }
                            `}
                          >
                            {page}
                          </button>
                        );
                      }
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      goToPage(
                        currentPage + 1
                      )
                    }
                    disabled={
                      currentPage ===
                      totalPages
                    }
                    aria-label="Next page"
                    className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-[#c01f53]/30 hover:text-[#c01f53] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronRight
                      size={16}
                    />
                  </button>
                </div>
              </div>

              <div className="h-1 w-full bg-slate-100">
                <div
                  className="h-full bg-[#c01f53] transition-all duration-300"
                  style={{
                    width: `${
                      (currentPage /
                        totalPages) *
                      100
                    }%`,
                  }}
                />
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-[24px] border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#c01f53]/10 text-[#c01f53]">
            <BookOpen size={25} />
          </div>

          <h3 className="mt-5 text-lg font-black text-slate-900">
            {idle ? "Search for a course" : "No courses found"}
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
            {idle
              ? "Type a course name or pick a country, level or intake to see matching courses."
              : "Try changing your filters or search keyword to discover more courses."}
          </p>
        </div>
      )}
    </section>
  );
}