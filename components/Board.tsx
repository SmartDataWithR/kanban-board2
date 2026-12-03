"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { DragDropProvider } from "@dnd-kit/react";
import { configurator } from "@dnd-kit/abstract";
import { Accessibility, defaultPreset } from "@dnd-kit/dom";
import { move } from "@dnd-kit/helpers";
import { boardReducer, cardsInColumn, columnsInOrder } from "@/lib/board-reducer";
import { loadBoard, saveBoard } from "@/lib/board-store";
import type { Board as BoardData } from "@/lib/board-types";
import { Column } from "./Column";

type DragOrder = Record<string, string[]>;

function cardIdsByColumn(board: BoardData): DragOrder {
  return Object.fromEntries(
    columnsInOrder(board).map((col) => [col.id, cardsInColumn(board, col.id).map((c) => c.id)]),
  );
}

function findCardPosition(order: DragOrder, cardId: string) {
  for (const [columnId, ids] of Object.entries(order)) {
    const index = ids.indexOf(cardId);
    if (index !== -1) return { columnId, index };
  }
  return null;
}

// dnd-kit's default screen-reader texts are English and name items by their UUID.
// Card and column titles come from the `data` set in Card.tsx and Column.tsx.
// Module-level so the plugin list is stable across renders.
const plugins = [
  ...defaultPreset.plugins.filter((plugin) => plugin !== Accessibility),
  configurator(Accessibility)({
    screenReaderInstructions: {
      draggable:
        "Leertaste drücken, um die Karte aufzunehmen. Mit den Pfeiltasten verschieben, mit der Leertaste ablegen, mit Escape abbrechen.",
    },
    announcements: {
      dragstart: ({ operation: { source } }) =>
        source ? `Karte „${source.data.title}“ aufgenommen.` : undefined,
      dragover: ({ operation: { source, target } }) => {
        if (!source || !target || source.id === target.id) return;
        return `Karte „${source.data.title}“ über Spalte „${target.data.columnTitle}“.`;
      },
      dragend: ({ operation: { source, target }, canceled }) => {
        if (!source) return;
        if (canceled || !target) return `Verschieben abgebrochen. Karte „${source.data.title}“ bleibt an ihrem Platz.`;
        return `Karte „${source.data.title}“ in Spalte „${target.data.columnTitle}“ abgelegt.`;
      },
    },
  }),
];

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

  // What is on screen: the in-progress drag order if dragging, otherwise the saved order.
  const renderedOrder = dragOrder ?? cardIdsByColumn(board);
  const cardsById = new Map(board.cards.map((c) => [c.id, c]));

  return (
    <DragDropProvider
      plugins={plugins}
      onDragStart={() => updateDragOrder(cardIdsByColumn(board))}
      onDragOver={(event) => {
        if (dragOrderRef.current) updateDragOrder(move(dragOrderRef.current, event));
      }}
      onDragEnd={(event) => {
        const finalOrder = dragOrderRef.current;
        updateDragOrder(null);
        const sourceId = event.operation.source?.id;
        if (event.canceled || !finalOrder || sourceId == null) return;
        const cardId = String(sourceId);
        const target = findCardPosition(finalOrder, cardId);
        if (target) dispatch({ type: "moveCard", cardId, toColumnId: target.columnId, toIndex: target.index });
      }}
    >
      <div className="grid items-start gap-4 md:grid-cols-3 md:gap-6">
        {columnsInOrder(board).map((column) => (
          <Column
            key={column.id}
            column={column}
            cards={(renderedOrder[column.id] ?? []).flatMap((id) => cardsById.get(id) ?? [])}
            dispatch={dispatch}
          />
        ))}
      </div>
    </DragDropProvider>
  );
}
