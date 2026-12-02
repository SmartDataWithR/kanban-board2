"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { DragDropProvider } from "@dnd-kit/react";
import { move } from "@dnd-kit/helpers";
import { boardReducer, cardsInColumn, columnsInOrder } from "@/lib/board-reducer";
import { loadBoard, saveBoard } from "@/lib/board-store";
import type { Board as BoardData } from "@/lib/board-types";
import { Column } from "./Column";

type DragOrder = Record<string, string[]>;

function orderOf(board: BoardData): DragOrder {
  return Object.fromEntries(
    columnsInOrder(board).map((col) => [col.id, cardsInColumn(board, col.id).map((c) => c.id)]),
  );
}

// Reads sessionStorage during the first render, so it must only run in the browser:
// render it through ClientBoard (ssr: false), never directly from a server component.
export function Board() {
  const [board, dispatch] = useReducer(boardReducer, undefined, loadBoard);
  // Card order while a drag is in progress; committed to the reducer on drop.
  const [dragOrder, setDragOrder] = useState<DragOrder | null>(null);
  const dragOrderRef = useRef<DragOrder | null>(null);

  function updateDragOrder(next: DragOrder | null) {
    dragOrderRef.current = next;
    setDragOrder(next);
  }

  useEffect(() => saveBoard(board), [board]);

  const order = dragOrder ?? orderOf(board);
  const cardsById = new Map(board.cards.map((c) => [c.id, c]));

  return (
    <DragDropProvider
      onDragStart={() => updateDragOrder(orderOf(board))}
      onDragOver={(event) => {
        if (dragOrderRef.current) updateDragOrder(move(dragOrderRef.current, event));
      }}
      onDragEnd={(event) => {
        const finalOrder = dragOrderRef.current;
        updateDragOrder(null);
        const cardId = event.operation.source?.id;
        if (event.canceled || !finalOrder || cardId == null) return;
        for (const [columnId, ids] of Object.entries(finalOrder)) {
          const index = ids.indexOf(String(cardId));
          if (index !== -1) {
            dispatch({ type: "moveCard", cardId: String(cardId), toColumnId: columnId, toIndex: index });
            return;
          }
        }
      }}
    >
      <div className="grid items-start gap-4 md:grid-cols-3 md:gap-6">
        {columnsInOrder(board).map((column) => (
          <Column
            key={column.id}
            column={column}
            cards={(order[column.id] ?? []).flatMap((id) => cardsById.get(id) ?? [])}
            dispatch={dispatch}
          />
        ))}
      </div>
    </DragDropProvider>
  );
}
