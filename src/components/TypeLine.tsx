import React from "react";
import type { Line } from "@/store/typewriter";
import { TypeChar } from "./TypeChar";

interface TypeLineProps {
  line: Line;
  lineIndex: number;
  isActiveLine: boolean;
  showCursor: boolean;
}

export const TypeLine: React.FC<TypeLineProps> = ({
  line,
  lineIndex,
  isActiveLine,
  showCursor,
}) => {
  const isLatestLine = isActiveLine;

  return (
    <div
      className="font-typewriter text-[15px] md:text-base leading-[1.85] min-h-[1.85em] whitespace-pre-wrap break-words"
      data-line={lineIndex}
    >
      {line.characters.map((ch, colIdx) => {
        const isLatestChar =
          isLatestLine && colIdx === line.characters.length - 1;
        return (
          <TypeChar
            key={`${lineIndex}-${colIdx}-${ch.timestamp}`}
            character={ch}
            isLatest={isLatestChar}
          />
        );
      })}
      {isActiveLine && showCursor && (
        <span className="inline-block w-[2px] h-[1.2em] bg-ink-black ml-[1px] align-text-bottom animate-blink-cursor" />
      )}
    </div>
  );
};
