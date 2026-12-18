export interface Favourite {
  title: string;
  year?: number;
  note: string;
}

export interface FavouriteLists {
  albums: Favourite[];
  songs: Favourite[];
}
