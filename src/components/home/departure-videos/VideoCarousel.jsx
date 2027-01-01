"use client";

import { useEffect, useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import VideoCard from "./VideoCard";

import cn from "@/lib/cn";
import { DRAG_THRESHOLD } from "./utils/videoUtils";

const VideoCarousel = ({
  videos,
  controller,
  onOpen,
  onImageError,
}) => {
  const [slideDirection, setSlideDirection] =
    useState(0);

  const {
    activeIndex,
    dragOffset,
    dragOffsetRef,
    visibleCards,
    goToIndex,
    goToPrevious,
    goToNext,
    handleDragStart,
    handleDragMove,
    handleDragEnd,
    stopAutoplay,
    isDraggingRef,
  } = controller;

  /*
   * Stop automatic carousel movement
   * when this component mounts.
   */
  useEffect(() => {
    stopAutoplay();

    return () => {
      stopAutoplay();
    };
  }, [stopAutoplay]);

  const handlePrevious = () => {
    setSlideDirection(-1);
    goToPrevious();
  };

  const handleNext = () => {
    setSlideDirection(1);
    goToNext();
  };

  const handleGoToIndex = (index) => {
    const forwardDistance =
      ((index - activeIndex) % videos.length +
        videos.length) %
      videos.length;
    const backwardDistance =
      forwardDistance - videos.length;

    setSlideDirection(
      forwardDistance === 0
        ? 0
        : forwardDistance <=
            Math.abs(backwardDistance)
          ? 1
          : -1
    );
    goToIndex(index);
  };

  const handlePointerDown = (
    event
  ) => {
    if (
      event.target.closest(
        "[data-carousel-control]"
      )
    ) {
      return;
    }

    event.currentTarget.setPointerCapture?.(
      event.pointerId
    );

    handleDragStart(
      event.clientX
    );
  };

  const handlePointerMove = (
    event
  ) => {
    if (!isDraggingRef.current) {
      return;
    }

    handleDragMove(
      event.clientX
    );
  };

  const handlePointerEnd = (
    event
  ) => {
    if (!isDraggingRef.current) {
      return;
    }

    event.currentTarget.releasePointerCapture?.(
      event.pointerId
    );

    if (dragOffsetRef.current > DRAG_THRESHOLD) {
      setSlideDirection(-1);
    } else if (
      dragOffsetRef.current < -DRAG_THRESHOLD
    ) {
      setSlideDirection(1);
    }

    handleDragEnd();
  };

  return (
    <div className="relative mx-auto w-full max-w-[1100px] overflow-hidden px-2 py-4 sm:px-4 sm:py-6 lg:py-7">
      <div
        className="relative h-[450px] w-full cursor-grab overflow-hidden active:cursor-grabbing sm:h-[520px] lg:h-[570px]"
        onPointerDown={
          handlePointerDown
        }
        onPointerMove={
          handlePointerMove
        }
        onPointerUp={
          handlePointerEnd
        }
        onPointerCancel={
          handlePointerEnd
        }
        style={{
          userSelect: "none",
          touchAction: "pan-y",
          perspective: "1500px",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[58%] w-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/[0.07] blur-[100px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[6%] left-1/2 h-px w-[65%] -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-300/35 to-transparent shadow-[0_0_20px_rgba(34,211,238,.35)]"
        />

{visibleCards.map((card) => (
  <VideoCard
    key={`${card.position}-${card.video.id}-${card.videoIndex}`}
    {...card}
    dragOffset={dragOffset}
    slideDirection={slideDirection}
    onOpen={onOpen}
    onImageError={onImageError}
  />
))}

        {videos.length > 1 && (
          <>
            <button
              type="button"
              data-carousel-control
              onClick={handlePrevious}
              aria-label="Previous departure video"
              className="absolute left-2 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white text-primary shadow-xl transition duration-300 hover:scale-110 hover:bg-secondary sm:left-5 sm:h-12 sm:w-12"
            >
              <ChevronLeft
                aria-hidden="true"
                size={24}
              />
            </button>

            <button
              type="button"
              data-carousel-control
              onClick={handleNext}
              aria-label="Next departure video"
              className="absolute right-2 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white text-primary shadow-xl transition duration-300 hover:scale-110 hover:bg-secondary sm:right-5 sm:h-12 sm:w-12"
            >
              <ChevronRight
                aria-hidden="true"
                size={24}
              />
            </button>
          </>
        )}
      </div>

      {videos.length > 1 && (
        <div
          className="mt-2 flex max-w-full items-center justify-center gap-2 overflow-hidden px-5 pb-2"
          aria-label="Departure video navigation"
        >
          {videos.map(
            (video, index) => {
              const isActive =
                index ===
                activeIndex;

              return (
                <button
                  key={`${video.id}-${index}`}
                  type="button"
                  data-carousel-control
                  aria-label={`Show departure video ${
                    index + 1
                  }`}
                  aria-current={
                    isActive
                      ? "true"
                      : undefined
                  }
                  onClick={() =>
                    handleGoToIndex(index)
                  }
                  className={cn(`
                    shrink-0 rounded-full
                    transition-all duration-500
                    ${
                      isActive
                        ? "h-2.5 w-9 bg-gradient-to-r from-primary to-cyan-400 shadow-[0_0_14px_rgba(34,211,238,.45)]"
                        : "h-2.5 w-2.5 bg-white/25 hover:bg-white/60"
                    }
                  `)}
                />
              );
            }
          )}
        </div>
      )}
    </div>
  );
};

export default VideoCarousel;