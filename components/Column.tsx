"use client";

import { useState, type Dispatch } from "react";
import { useDroppable } from "@dnd-kit/react";
import { CollisionPriority } from "@dnd-kit/abstract";
import type { BoardAction } from "@/lib/board-reducer";
import type { Card as CardData, Column as ColumnData } from "@/lib/board-types";
import { Card } from "./Card";

type Props = {
  column: ColumnData;
  cards: CardData[];
  dispatch: Dispatch<BoardAction>;
};

export function Column({ column, cards, dispatch }: Props) {
  const { ref, isDropTarget } = useDroppable({
    id: column.id,
    type: "column",
    accept: "card",
    collisionPriority: CollisionPriority.Low,
  });
  const [title, setTitle] = useState("");

  return (
    <section
      ref={ref}
      aria-labelledby={`col-${column.id}`}
      className={`flex flex-col gap-3 rounded-lg p-3 ${isDropTarget ? "bg-slate-200" : "bg-slate-100"}`}
    >
      <h2 id={`col-${column.id}`} className="font-semibold text-slate-700">
        {column.title} <span className="text-sm font-normal text-slate-500">({cards.length})</span>
      </h2>

      <ul className="flex min-h-12 flex-col gap-2">
        {cards.map((card, index) => (
          <Card key={card.id} card={card} columnId={column.id} index={index} dispatch={dispatch} />
        ))}
      </ul>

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
          className="min-w-0 flex-1 rounded border border-slate-300 bg-white px-2 py-1 text-sm"
        />
        <button type="submit" className="rounded bg-slate-700 px-3 py-1 text-sm text-white hover:bg-slate-800">
          Hinzufügen
        </button>
      </form>
    </section>
  );
}
