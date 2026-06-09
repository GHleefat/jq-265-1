import React, { useEffect, useCallback, useState } from "react";
import { Paper } from "@/components/Paper";
import { RibbonKnob } from "@/components/RibbonKnob";
import {
  useTypewriterStore,
  MAX_CHARS_PER_LINE,
  MAX_LINES_PER_PAGE,
} from "@/store/typewriter";
import {
  playKeySound,
  playReturnSound,
  playFeedSound,
  playPageTurnSound,
} from "@/hooks/useTypewriterSounds";

export default function Home() {
  const {
    addCharacter,
    addNewLine,
    currentColumn,
    currentLine,
    currentPageIndex,
    isShaking,
    triggerShake,
    triggerFeed,
    triggerPageTurn,
    pages,
  } = useTypewriterStore();

  const [showHint, setShowHint] = useState(true);

  const handleNewPage = useCallback(() => {
    playPageTurnSound();
    triggerPageTurn();
  }, [triggerPageTurn]);

  const handleLineBreak = useCallback(
    (withFeed: boolean) => {
      const result = addNewLine();
      if (withFeed) {
        playFeedSound();
        triggerFeed();
      }
      playReturnSound();
      triggerShake();
      if (result === "page-full") {
        handleNewPage();
      }
    },
    [addNewLine, triggerFeed, triggerShake, handleNewPage],
  );

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === "Enter") {
        e.preventDefault();
        handleLineBreak(true);
        return;
      }

      if (e.key === "Backspace") {
        e.preventDefault();
        return;
      }

      if (e.key.length === 1) {
        e.preventDefault();
        const result = addCharacter(e.key);
        playKeySound();
        triggerShake();

        if (result === "line-full") {
          handleLineBreak(false);
        } else if (result === "page-full") {
          handleNewPage();
        }
      }
    },
    [addCharacter, handleLineBreak, handleNewPage, triggerShake],
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 6000);
    return () => clearTimeout(timer);
  }, []);

  const totalChars = pages.reduce(
    (pSum, page) =>
      pSum +
      page.lines.reduce((lSum, line) => lSum + line.characters.length, 0),
    0,
  );

  return (
    <div className="w-screen h-screen wood-grain overflow-hidden flex flex-col">
      <header className="relative z-20 flex items-center justify-between px-6 md:px-10 py-4">
        <div className="flex flex-col">
          <h1 className="font-typewriter text-paper-aged text-lg md:text-xl tracking-wider">
            ANTIQUE TYPEWRITER
          </h1>
          <p className="font-typewriter text-paper-aged/50 text-[10px] md:text-xs tracking-widest mt-0.5">
            — MODEL No.1923 —
          </p>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex flex-col items-end font-typewriter text-paper-aged/70 text-xs leading-relaxed">
            <span>第 {currentPageIndex + 1} 页</span>
            <span>
              行 {currentLine + 1} / {MAX_LINES_PER_PAGE}
            </span>
            <span>
              列 {currentColumn} / {MAX_CHARS_PER_LINE}
            </span>
            <span>总字符 {totalChars}</span>
          </div>

          <RibbonKnob />
        </div>
      </header>

      <div
        className={`flex-1 relative overflow-y-auto ${
          isShaking ? "animate-machine-shake" : ""
        }`}
      >
        <div className="absolute inset-0 pointer-events-none opacity-30">
          <div
            className="absolute top-8 left-1/2 -translate-x-1/2 w-[85%] h-6 rounded-b-full"
            style={{
              background:
                "radial-gradient(ellipse at center top, rgba(0,0,0,0.6) 0%, transparent 70%)",
            }}
          />
        </div>

        <Paper />

        {showHint && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30">
            <div
              className="font-typewriter text-paper-aged/70 text-sm tracking-wide px-6 py-3 rounded-sm border border-paper-aged/30"
              style={{
                background: "rgba(61, 41, 20, 0.7)",
                backdropFilter: "blur(4px)",
                animation: "fadeInOut 6s ease-in-out forwards",
              }}
            >
              在键盘上打字开始体验 · 按 Enter 换行 · 右上角旋钮切换红黑色带
            </div>
          </div>
        )}

        <div
          className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(26,18,8,0.8) 0%, transparent 100%)",
          }}
        />
      </div>

      <footer className="relative z-20 flex items-center justify-between px-6 md:px-10 py-3 border-t border-machine-light/30">
        <div className="font-typewriter text-paper-aged/40 text-[10px] tracking-widest">
          Ⓒ VINTAGE WRITING MACHINE CO.
        </div>
        <div className="font-typewriter text-paper-aged/40 text-[10px] tracking-widest">
          提示: 打字机不支持退格 · 落笔无悔
        </div>
      </footer>

      <style>{`
        @keyframes fadeInOut {
          0% { opacity: 0; transform: translate(-50%, 10px); }
          15% { opacity: 1; transform: translate(-50%, 0); }
          75% { opacity: 1; }
          100% { opacity: 0; transform: translate(-50%, -10px); }
        }
      `}</style>
    </div>
  );
}
