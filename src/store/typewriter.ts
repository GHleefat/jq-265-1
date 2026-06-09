import { create } from "zustand";

export type RibbonColor = "black" | "red";

export interface Character {
  value: string;
  color: RibbonColor;
  timestamp: number;
}

export interface Line {
  characters: Character[];
}

export interface Page {
  lines: Line[];
}

export const MAX_CHARS_PER_LINE = 68;
export const MAX_LINES_PER_PAGE = 22;

interface TypewriterState {
  pages: Page[];
  currentPageIndex: number;
  currentLine: number;
  currentColumn: number;
  ribbonColor: RibbonColor;
  isShaking: boolean;
  isFeeding: boolean;
  isTurningPage: boolean;

  addCharacter: (char: string) => "typed" | "line-full" | "page-full";
  addNewLine: () => "newline" | "page-full";
  toggleRibbonColor: () => void;
  setRibbonColor: (color: RibbonColor) => void;
  triggerShake: () => void;
  triggerFeed: () => void;
  triggerPageTurn: () => void;
  reset: () => void;
}

function createEmptyPage(): Page {
  return { lines: [{ characters: [] }] };
}

export const useTypewriterStore = create<TypewriterState>((set, get) => ({
  pages: [createEmptyPage()],
  currentPageIndex: 0,
  currentLine: 0,
  currentColumn: 0,
  ribbonColor: "black",
  isShaking: false,
  isFeeding: false,
  isTurningPage: false,

  addCharacter: (char: string) => {
    const state = get();
    const { pages, currentPageIndex, currentLine, currentColumn, ribbonColor } =
      state;

    if (currentColumn >= MAX_CHARS_PER_LINE) {
      if (currentLine >= MAX_LINES_PER_PAGE - 1) {
        return "page-full";
      }
      return "line-full";
    }

    const newPages = pages.map((page, pIdx) => {
      if (pIdx !== currentPageIndex) return page;
      return {
        ...page,
        lines: page.lines.map((line, lIdx) => {
          if (lIdx !== currentLine) return line;
          return {
            ...line,
            characters: [
              ...line.characters,
              { value: char, color: ribbonColor, timestamp: Date.now() },
            ],
          };
        }),
      };
    });

    set({
      pages: newPages,
      currentColumn: currentColumn + 1,
    });

    return "typed";
  },

  addNewLine: () => {
    const state = get();
    const { pages, currentPageIndex, currentLine } = state;

    if (currentLine >= MAX_LINES_PER_PAGE - 1) {
      const newPages = [...pages, createEmptyPage()];
      set({
        pages: newPages,
        currentPageIndex: currentPageIndex + 1,
        currentLine: 0,
        currentColumn: 0,
      });
      return "page-full";
    }

    const newPages = pages.map((page, pIdx) => {
      if (pIdx !== currentPageIndex) return page;
      return {
        ...page,
        lines: [...page.lines, { characters: [] }],
      };
    });

    set({
      pages: newPages,
      currentLine: currentLine + 1,
      currentColumn: 0,
    });

    return "newline";
  },

  toggleRibbonColor: () => {
    set((state) => ({
      ribbonColor: state.ribbonColor === "black" ? "red" : "black",
    }));
  },

  setRibbonColor: (color: RibbonColor) => {
    set({ ribbonColor: color });
  },

  triggerShake: () => {
    set({ isShaking: true });
    setTimeout(() => set({ isShaking: false }), 100);
  },

  triggerFeed: () => {
    set({ isFeeding: true });
    setTimeout(() => set({ isFeeding: false }), 350);
  },

  triggerPageTurn: () => {
    set({ isTurningPage: true });
    setTimeout(() => set({ isTurningPage: false }), 600);
  },

  reset: () => {
    set({
      pages: [createEmptyPage()],
      currentPageIndex: 0,
      currentLine: 0,
      currentColumn: 0,
      ribbonColor: "black",
      isShaking: false,
      isFeeding: false,
      isTurningPage: false,
    });
  },
}));
