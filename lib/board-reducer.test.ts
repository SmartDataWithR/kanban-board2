import { describe, expect, it } from "vitest";
import { boardReducer, cardsInColumn, createInitialBoard, type BoardAction } from "./board-reducer";
import type { Board } from "./board-types";

function apply(board: Board, ...actions: BoardAction[]) {
  return actions.reduce(boardReducer, board);
}

const add = (cardId: string, columnId: string, title = cardId): BoardAction => ({
  type: "addCard",
  cardId,
  columnId,
  title,
});

const titles = (board: Board, columnId: string) => cardsInColumn(board, columnId).map((c) => c.title);

const positions = (board: Board, columnId: string) => cardsInColumn(board, columnId).map((c) => c.position);

// todo: a, b, c   doing: x, y
const seeded = () => apply(createInitialBoard(), add("a", "todo"), add("b", "todo"), add("c", "todo"), add("x", "doing"), add("y", "doing"));

describe("createInitialBoard", () => {
  it("has three empty columns in order", () => {
    const board = createInitialBoard();
    expect(board.columns.map((c) => c.title)).toEqual(["To Do", "In Arbeit", "Erledigt"]);
    expect(board.cards).toEqual([]);
  });
});

describe("addCard", () => {
  it("appends the card to the end of the column with trimmed fields", () => {
    const board = apply(seeded(), {
      type: "addCard",
      cardId: "d",
      columnId: "todo",
      title: "  Neu  ",
      description: " Text ",
    });
    expect(titles(board, "todo")).toEqual(["a", "b", "c", "Neu"]);
    expect(cardsInColumn(board, "todo")[3]).toMatchObject({ description: "Text", position: 3 });
  });

  it.each(["", "   "])("rejects the empty title %j", (title) => {
    const before = seeded();
    expect(apply(before, add("d", "todo", title))).toBe(before);
  });

  it("ignores unknown columns and duplicate ids", () => {
    const before = seeded();
    expect(apply(before, add("d", "nope"))).toBe(before);
    expect(apply(before, add("a", "done"))).toBe(before);
  });
});

describe("updateCard", () => {
  it("changes title and description, allowing an empty description", () => {
    const board = apply(seeded(), { type: "updateCard", cardId: "b", title: " B2 ", description: "" });
    expect(board.cards.find((c) => c.id === "b")).toMatchObject({ title: "B2", description: "", position: 1 });
  });

  it("rejects an empty title", () => {
    const before = seeded();
    expect(apply(before, { type: "updateCard", cardId: "b", title: "  ", description: "x" })).toBe(before);
  });
});

describe("deleteCard", () => {
  it("removes the card and keeps the others in order without gaps", () => {
    const board = apply(seeded(), { type: "deleteCard", cardId: "b" });
    expect(titles(board, "todo")).toEqual(["a", "c"]);
    expect(positions(board, "todo")).toEqual([0, 1]);
    expect(titles(board, "doing")).toEqual(["x", "y"]);
  });
});

describe("moveCard", () => {
  it("reorders within a column and touches no other column", () => {
    const before = seeded();
    const board = apply(before, { type: "moveCard", cardId: "a", toColumnId: "todo", toIndex: 2 });
    expect(titles(board, "todo")).toEqual(["b", "c", "a"]);
    expect(positions(board, "todo")).toEqual([0, 1, 2]);
    expect(cardsInColumn(board, "doing")).toEqual(cardsInColumn(before, "doing"));
  });

  it("moves to an exact index in another column, keeping both orders gap-free", () => {
    const board = apply(seeded(), { type: "moveCard", cardId: "b", toColumnId: "doing", toIndex: 1 });
    expect(titles(board, "todo")).toEqual(["a", "c"]);
    expect(titles(board, "doing")).toEqual(["x", "b", "y"]);
    expect(positions(board, "todo")).toEqual([0, 1]);
    expect(positions(board, "doing")).toEqual([0, 1, 2]);
  });

  it("moves into an empty column and clamps the index", () => {
    const board = apply(seeded(), { type: "moveCard", cardId: "c", toColumnId: "done", toIndex: 99 });
    expect(titles(board, "done")).toEqual(["c"]);
    expect(positions(board, "done")).toEqual([0]);
  });

  it("ignores unknown cards and columns", () => {
    const before = seeded();
    expect(apply(before, { type: "moveCard", cardId: "zzz", toColumnId: "done", toIndex: 0 })).toBe(before);
    expect(apply(before, { type: "moveCard", cardId: "a", toColumnId: "nope", toIndex: 0 })).toBe(before);
  });

  it("moves a card up to the top of its column", () => {
    const board = apply(seeded(), { type: "moveCard", cardId: "c", toColumnId: "todo", toIndex: 0 });
    expect(titles(board, "todo")).toEqual(["c", "a", "b"]);
    expect(positions(board, "todo")).toEqual([0, 1, 2]);
  });

  it("returns the same board when the card is dropped where it already is", () => {
    const before = seeded();
    expect(apply(before, { type: "moveCard", cardId: "b", toColumnId: "todo", toIndex: 1 })).toBe(before);
    expect(apply(before, { type: "moveCard", cardId: "c", toColumnId: "todo", toIndex: 99 })).toBe(before);
  });

  it("keeps unchanged cards as the same objects", () => {
    const before = seeded();
    const board = apply(before, { type: "moveCard", cardId: "c", toColumnId: "done", toIndex: 0 });
    const byId = (b: Board, id: string) => b.cards.find((c) => c.id === id);
    for (const id of ["a", "b", "x", "y"]) expect(byId(board, id)).toBe(byId(before, id));
  });
});

describe("unknown ids", () => {
  it("leaves the board untouched for update and delete", () => {
    const before = seeded();
    expect(apply(before, { type: "deleteCard", cardId: "zzz" })).toBe(before);
    expect(apply(before, { type: "updateCard", cardId: "zzz", title: "t", description: "" })).toBe(before);
  });
});

describe("invariants", () => {
  it("keeps ids unique and positions 0..n-1 per column after mixed actions", () => {
    const board = apply(
      seeded(),
      { type: "moveCard", cardId: "a", toColumnId: "doing", toIndex: 0 },
      { type: "deleteCard", cardId: "x" },
      add("z", "done"),
      { type: "moveCard", cardId: "y", toColumnId: "done", toIndex: 0 },
      { type: "moveCard", cardId: "b", toColumnId: "todo", toIndex: 5 },
      { type: "deleteCard", cardId: "c" },
    );
    expect(new Set(board.cards.map((c) => c.id)).size).toBe(board.cards.length);
    for (const col of board.columns) {
      expect(positions(board, col.id)).toEqual(cardsInColumn(board, col.id).map((_, i) => i));
    }
    expect(board.cards.map((c) => c.id).sort()).toEqual(["a", "b", "y", "z"]);
  });
});
