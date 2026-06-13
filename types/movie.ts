export type FavoriteMovie = {
  id: number;
  title: string;
  overview: string;
  genre: string;
};

export type MovieDetails = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  release_date: string;
  runtime: number;
  vote_average: number;
  genres: {
    id: number;
    name: string;
  }[];
};
