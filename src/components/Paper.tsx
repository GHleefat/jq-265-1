import React from "react";
import { useTypewriterStore, MAX_LINES_PER_PAGE } from "@/store/typewriter";
import { TypeLine } from "./TypeLine";

export const Paper: React.FC = () => {
  const { pages, currentPageIndex, currentLine, isFeeding, isTurningPage } =
    useTypewriterStore();

  const currentPage = pages[currentPageIndex];

  const animClass = isTurningPage
    ? "animate-page-turn"
    : isFeeding
      ? "animate-paper-feed"
      : "";

  return (
    <div className="relative w-full min-h-full flex items-start justify-center py-6 px-4">
      <div
        className={`relative bg-paper paper-texture shadow-paper w-full max-w-[640px] aspect-[1/1.414] rounded-sm overflow-hidden flex-shrink-0 ${animClass}`}
        style={{
          transformOrigin: "center top",
        }}
      >
        <div className="absolute inset-0 shadow-paper-edge pointer-events-none" />

        <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-b from-paper-aged/50 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-paper-aged/40 to-transparent pointer-events-none" />
        <div className="absolute top-0 bottom-0 left-0 w-4 bg-gradient-to-r from-paper-aged/30 to-transparent pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-4 bg-gradient-to-l from-paper-aged/30 to-transparent pointer-events-none" />

        <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-paper-aged/60 rounded-tl-sm pointer-events-none" />
        <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-paper-aged/60 rounded-tr-sm pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-paper-aged/60 rounded-bl-sm pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-paper-aged/60 rounded-br-sm pointer-events-none" />

        <div className="relative z-10 p-8 md:p-10 h-full flex flex-col">
          <div className="flex-1 flex flex-col gap-0 overflow-hidden">
            {Array.from({ length: MAX_LINES_PER_PAGE }).map((_, lineIdx) => {
              const lineData = currentPage.lines[lineIdx];
              const isActive = lineIdx === currentLine;

              if (lineData) {
                return (
                  <TypeLine
                    key={lineIdx}
                    line={lineData}
                    lineIndex={lineIdx}
                    isActiveLine={isActive}
                    showCursor={isActive}
                  />
                );
              }

              if (isActive) {
                return (
                  <TypeLine
                    key={lineIdx}
                    line={{ characters: [] }}
                    lineIndex={lineIdx}
                    isActiveLine={true}
                    showCursor={true}
                  />
                );
              }

              return (
                <div
                  key={lineIdx}
                  className="font-typewriter text-[15px] md:text-base leading-[1.85] min-h-[1.85em] text-transparent select-none"
                >
                  &nbsp;
                </div>
              );
            })}
          </div>
        </div>

        <div className="absolute bottom-3 right-4 text-[10px] md:text-xs font-typewriter text-paper-aged/70 select-none">
          — {currentPageIndex + 1} —
        </div>
      </div>
    </div>
  );
};
