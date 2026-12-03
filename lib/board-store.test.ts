import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { boardReducer, createInitialBoard } from "./board-reducer";
import { loadBoard, saveBoard } from "./board-store";

function memoryStorage() {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
    removeItem: (key: string) => void data.delete(key),
    clear: () => data.clear(),
  };
}

beforeEach(() => {
  vi.stubGlobal("sessionStorage", memoryStorage());
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("loadBoard", () => {
  it("returns the initial board when nothing is stored", () => {
    expect(loadBoard()).toEqual(createInitialBoard());
  });

  it("returns what saveBoard stored", () => {
    const board = boardReducer(createInitialBoard(), {
      type: "addCard",
      cardId: "a",
      columnId: "todo",
      title: "Karte",
    });
    saveBoard(board);
    expect(loadBoard()).toEqual(board);
  });

  it.each([
    ["unparseable JSON", "{nope"],
    ["wrong shape", JSON.stringify({ foo: 1 })],
    ["card in unknown column", JSON.stringify({ ...createInitialBoard(), cards: [{ id: "a", columnId: "x", title: "t", description: "", position: 0 }] })],
    ["card with empty title", JSON.stringify({ ...createInitialBoard(), cards: [{ id: "a", columnId: "todo", title: " ", description: "", position: 0 }] })],
    ["duplicate card ids", JSON.stringify({ ...createInitialBoard(), cards: [{ id: "a", columnId: "todo", title: "t", description: "", position: 0 }, { id: "a", columnId: "done", title: "u", description: "", position: 0 }] })],
    ["duplicate column ids", JSON.stringify({ ...createInitialBoard(), columns: [{ id: "todo", title: "A", position: 0 }, { id: "todo", title: "B", position: 1 }] })],
    ["fractional position", JSON.stringify({ ...createInitialBoard(), cards: [{ id: "a", columnId: "todo", title: "t", description: "", position: 0.5 }] })],
  ])("falls back to the initial board for %s", (_, raw) => {
    sessionStorage.setItem("kanban-board", raw);
    expect(loadBoard()).toEqual(createInitialBoard());
  });

  it("falls back when storage access throws", () => {
    vi.stubGlobal("sessionStorage", {
      ...memoryStorage(),
      getItem: () => {
        throw new Error("SecurityError");
      },
    });
    expect(loadBoard()).toEqual(createInitialBoard());
  });
});

describe("saveBoard", () => {
  it("swallows storage errors", () => {
    vi.stubGlobal("sessionStorage", {
      ...memoryStorage(),
      setItem: () => {
        throw new Error("QuotaExceededError");
      },
    });
    expect(() => saveBoard(createInitialBoard())).not.toThrow();
  });
});
