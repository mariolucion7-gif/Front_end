export interface BingoSession {
  id: string;
  name: string;
  /** Rótulo curto usado no resumo da participação. */
  shortName: string;
  description: string;
  cardPrice: number;
  boardSize: number;
  dateLabel: string;
  capacityLabel: string;
}

export const listBoardNumbers = (session: BingoSession): number[] =>
  Array.from({ length: session.boardSize }, (_, i) => i + 1);
