"use client";

import { useState, type Dispatch } from "react";
import { useSortable } from "@dnd-kit/react/sortable";
import type { BoardAction } from "@/lib/board-reducer";
import type { Card as CardData } from "@/lib/board-types";

type Props = {
  card: CardData;
  // Column the card is rendered in; differs from card.columnId while dragging across columns.
  columnId: string;
  index: number;
  dispatch: Dispatch<BoardAction>;
};

const actionClass =
  "min-h-11 min-w-11 rounded-card px-2 font-heading text-xs font-medium transition-colors duration-150 md:min-h-8 md:min-w-0";
const fieldClass =
  "rounded-card border border-field-line bg-surface px-3 py-2 text-ink placeholder:text-ink-muted";

function GripIcon() {
  return (
    <svg
      width="12"
      height="18"
      viewBox="0 0 12 18"
      aria-hidden="true"
      fill="currentColor"
    >
      {[3, 9].flatMap((x) =>
        [3, 9, 15].map((y) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" />
        )),
      )}
    </svg>
  );
}

// An index card: title on top, an orange rule beneath it, the note below in the body face.
export function Card({ card, columnId, index, dispatch }: Props) {
  const [editing, setEditing] = useState(false);
  const { ref, handleRef, isDragging } = useSortable({
    id: card.id,
    index,
    group: columnId,
    type: "card",
    accept: "card",
    // The drag handle is hidden while editing; without this the whole card would become the drag button.
    disabled: editing,
  });
  const [title, setTitle] = useState(card.title);
  const [description, setDescription] = useState(card.description);

  function startEditing() {
    setTitle(card.title);
    setDescription(card.description);
    setEditing(true);
  }

  return (
    <li
      ref={ref}
      className={`rounded-card border bg-surface transition-[box-shadow,transform,border-color] duration-200 ease-out-expo ${
        isDragging
          ? "relative z-10 -rotate-1 border-accent shadow-lift"
          : "border-line"
      }`}
    >
      {/* The handle stays mounted while editing (only hidden): dnd-kit then never makes the whole <li> its drag button. */}
      <div className="grid grid-cols-[auto_1fr] gap-x-1 pt-2 pr-3 pb-1 pl-1">
        <button
          ref={handleRef}
          type="button"
          aria-label={`Karte „${card.title}“ verschieben`}
          className={`flex min-h-11 min-w-8 cursor-grab touch-none items-center justify-center self-start rounded-card text-ink-muted hover:bg-hover hover:text-ink active:cursor-grabbing md:min-h-8 ${
            editing ? "invisible" : ""
          }`}
        >
          <GripIcon />
        </button>
        {editing ? (
          <form
            className="flex min-w-0 flex-col gap-3 py-1.5"
            onSubmit={(e) => {
              e.preventDefault();
              if (!title.trim()) return;
              dispatch({
                type: "updateCard",
                cardId: card.id,
                title,
                description,
              });
              setEditing(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") setEditing(false);
            }}
          >
            <label className="flex flex-col gap-1 text-xs font-medium text-ink-muted">
              Titel
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                autoFocus
                className={`${fieldClass} font-heading text-sm font-medium`}
              />
            </label>
            <label className="flex flex-col gap-1 text-xs font-medium text-ink-muted">
              Beschreibung
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className={`${fieldClass} resize-y font-body text-sm`}
              />
            </label>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditing(false)}
                className={`${actionClass} px-3 text-ink-muted hover:bg-hover`}
              >
                Abbrechen
              </button>
              <button
                type="submit"
                className={`${actionClass} bg-plate px-3 text-plate-ink hover:opacity-85`}
              >
                Speichern
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="min-w-0 py-1.5">
              <p className="font-heading text-sm leading-snug font-medium break-words text-ink">
                {card.title}
              </p>
              <div
                className="mt-2 h-0.5 w-8 rounded-full bg-accent"
                aria-hidden="true"
              />
              {card.description && (
                <p className="mt-2 max-w-[65ch] font-body text-sm leading-relaxed whitespace-pre-wrap break-words text-ink-muted">
                  {card.description}
                </p>
              )}
            </div>
            <div className="col-span-2 flex justify-end gap-1">
              <button
                type="button"
                onClick={startEditing}
                className={`${actionClass} text-ink-muted hover:bg-hover hover:text-ink`}
              >
                Bearbeiten
              </button>
              <button
                type="button"
                onClick={() =>
                  dispatch({ type: "deleteCard", cardId: card.id })
                }
                className={`${actionClass} text-danger hover:bg-danger-soft`}
              >
                Löschen
              </button>
            </div>
          </>
        )}
      </div>
    </li>
  );
}
