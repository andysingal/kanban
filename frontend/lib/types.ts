export interface ICard {
  id: string
  title: string
  details: string
}

export interface IColumn {
  id: string
  title: string
  cards: ICard[]
}

export interface IBoard {
  id: string
  name: string
  columns: IColumn[]
}
