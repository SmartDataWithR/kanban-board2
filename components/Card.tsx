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

export function Card({ card, columnId, index, dispatch }: Props) {
  const { ref, handleRef, isDragging } = useSortable({
    id: card.id,
    index,
    group: columnId,
    type: "card",
    accept: "card",
  });
  const [editing, setEditing] = useState(false);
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
      className={`rounded border border-slate-200 bg-white p-2 shadow-sm ${isDragging ? "opacity-50" : ""}`}
    >
      {editing ? (
        <form
          className="flex flex-col gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!title.trim()) return;
            dispatch({ type: "updateCard", cardId: card.id, title, description });
            setEditing(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") setEditing(false);
          }}
        >
          <input
            aria-label="Titel"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
            className="rounded border border-slate-300 px-2 py-1 text-sm"
          />
          <textarea
            aria-label="Beschreibung"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="rounded border border-slate-300 px-2 py-1 text-sm"
          />
          <div className="flex gap-2">
            <button type="submit" className="rounded bg-slate-700 px-2 py-1 text-xs text-white">
              Speichern
            </button>
            <button type="button" onClick={() => setEditing(false)} className="rounded px-2 py-1 text-xs text-slate-600">
              Abbrechen
            </button>
          </div>
        </form>
      ) : (
        <div className="flex items-start gap-2">
          <button
            ref={handleRef}
            type="button"
            aria-label={`Karte „${card.title}“ verschieben`}
            className="cursor-grab touch-none px-1 text-slate-400 hover:text-slate-700"
          >
            ⠿
          </button>
          <div className="min-w-0 flex-1">
            <p className="break-words text-sm font-medium text-slate-800">{card.title}</p>
            {card.description && (
              <p className="mt-1 whitespace-pre-wrap break-words text-xs text-slate-600">{card.description}</p>
            )}
          </div>
          <div className="flex shrink-0 gap-1">
            <button type="button" onClick={startEditing} className="rounded px-1 text-xs text-slate-600 hover:bg-slate-100">
              Bearbeiten
            </button>
            <button
              type="button"
              onClick={() => dispatch({ type: "deleteCard", cardId: card.id })}
              className="rounded px-1 text-xs text-red-600 hover:bg-red-50"
            >
              Löschen
            </button>
          </div>
        </div>
      )}
    </li>
  );
}
