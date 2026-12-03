"use client";

import { useState, type Dispatch } from "react";
import { useDroppable } from "@dnd-kit/react";
import { CollisionPriority } from "@dnd-kit/abstract";
import type { BoardAction } from "@/lib/board-reducer";
import type { Card as CardData, Column as ColumnData } from "@/lib/board-types";
import { Card, CARD_DRAG_TYPE } from "./Card";

type Props = {
  column: ColumnData;
  cards: CardData[];
  dispatch: Dispatch<BoardAction>;
};

// A column is a drawer of an index-card box: a label plate on top, cards filed below.
export function Column({ column, cards, dispatch }: Props) {
  const { ref, isDropTarget } = useDroppable({
    id: column.id,
    type: "column",
    accept: CARD_DRAG_TYPE,
    collisionPriority: CollisionPriority.Low,
    // Read by the German screen-reader announcements in Board.tsx.
    data: { columnTitle: column.title },
  });
  const [title, setTitle] = useState("");

  return (
    <section
      ref={ref}
      aria-labelledby={`col-${column.id}`}
      className={`flex flex-col gap-4 rounded-drawer border p-3 transition-colors duration-200 ease-out-expo md:p-4 ${
        isDropTarget ? "border-dashed border-accent bg-drawer-target" : "border-transparent bg-drawer"
      }`}
    >
      <h2
        id={`col-${column.id}`}
        className="flex items-baseline justify-between gap-3 rounded-card bg-plate px-3 py-2 font-heading text-sm font-semibold tracking-wide text-plate-ink uppercase"
      >
        {column.title}
        <span className="font-medium tabular-nums">
          {cards.length}
          <span className="sr-only"> Karten</span>
        </span>
      </h2>

      <div className="relative">
        <ul className="flex min-h-20 flex-col gap-3">
          {cards.map((card, index) => (
            <Card
              key={card.id}
              card={card}
              columnId={column.id}
              columnTitle={column.title}
              index={index}
              dispatch={dispatch}
            />
          ))}
        </ul>
        {cards.length === 0 && !isDropTarget && (
          <p className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-card border border-dashed border-line px-4 text-center font-body text-sm text-ink-muted">
            Noch keine Karten. Lege unten eine an oder zieh eine hierher.
          </p>
        )}
      </div>

      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (!title.trim()) return;
          dispatch({ type: "addCard", cardId: crypto.randomUUID(), columnId: column.id, title });
          setTitle("");
        }}
      >
        <label htmlFor={`new-${column.id}`} className="sr-only">
          Neue Karte in {column.title}
        </label>
        <input
          id={`new-${column.id}`}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Neue Karte…"
          className="min-h-11 min-w-0 flex-1 rounded-card border border-field-line bg-surface px-3 text-sm text-ink placeholder:text-ink-muted md:min-h-9"
        />
        <button
          type="submit"
          className="min-h-11 rounded-card bg-plate px-4 text-sm font-medium text-plate-ink transition-opacity duration-150 hover:opacity-85 md:min-h-9"
        >
          Hinzufügen
        </button>
      </form>
    </section>
  );
}
