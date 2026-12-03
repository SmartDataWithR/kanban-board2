// The only module that touches storage. Swap this file's internals for the DB later.
import { createInitialBoard } from "./board-reducer";
import type { Board } from "./board-types";

const STORAGE_KEY = "kanban-board";

export function loadBoard(): Board {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (isBoard(parsed)) return parsed;
      console.warn("Gespeichertes Board ist ungültig, starte mit leerem Board.");
    }
  } catch (error) {
    console.warn("Board konnte nicht geladen werden, starte mit leerem Board.", error);
  }
  return createInitialBoard();
}

export function saveBoard(board: Board): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(board));
  } catch (error) {
    // e.g. quota exceeded: keep working with the in-memory state.
    console.error("Board konnte nicht gespeichert werden.", error);
  }
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;
const isString = (v: unknown): v is string => typeof v === "string";
const isPosition = (v: unknown): v is number => Number.isInteger(v) && (v as number) >= 0;

function isBoard(value: unknown): value is Board {
  if (!isObject(value) || !isString(value.id)) return false;
  const { columns, cards } = value;
  if (!Array.isArray(columns) || !Array.isArray(cards)) return false;

  const columnsValid = columns.every(
    (c) => isObject(c) && isString(c.id) && isString(c.title) && isPosition(c.position),
  );
  if (!columnsValid) return false;

  // IDs must be unique (future primary keys); duplicates would break React keys and dnd-kit.
  const columnIds = new Set(columns.map((c) => c.id));
  if (columnIds.size !== columns.length) return false;
  if (new Set(cards.map((c) => (isObject(c) ? c.id : undefined))).size !== cards.length) return false;
  return cards.every(
    (c) =>
      isObject(c) &&
      isString(c.id) &&
      isString(c.columnId) &&
      columnIds.has(c.columnId) &&
      isString(c.title) &&
      c.title.trim() !== "" &&
      isString(c.description) &&
      isPosition(c.position),
  );
}
