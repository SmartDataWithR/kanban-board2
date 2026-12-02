// Relational shape on purpose: each type maps 1:1 to a future DB table.

export type Column = {
  id: string;
  title: string;
  position: number;
};

export type Card = {
  id: string;
  columnId: string;
  title: string;
  description: string;
  position: number;
};

export type Board = {
  id: string;
  columns: Column[];
  cards: Card[];
};
