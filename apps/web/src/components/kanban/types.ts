export type UniqueIdentifier = string | number;

export interface Column {
  id: UniqueIdentifier;
  title: string;
}

export interface Item {
  id: UniqueIdentifier;
  columnId: UniqueIdentifier;
  [key: string]: any;
}
