import { FavoriteMovie } from "@/types/movie";
import * as SQLite from "expo-sqlite";

const DATABASE_NAME = "movies.db";

let databasePromise: Promise<SQLite.SQLiteDatabase> | null = null;

const getDatabase = () => {
  if (!databasePromise) {
    databasePromise = SQLite.openDatabaseAsync(DATABASE_NAME)
      .then(async (database) => {
        await database.execAsync(`
          PRAGMA journal_mode = WAL;
          CREATE TABLE IF NOT EXISTS favorites (
            id INTEGER PRIMARY KEY NOT NULL,
            title TEXT NOT NULL,
            overview TEXT NOT NULL,
            genre TEXT NOT NULL
          );
        `);

        return database;
      })
      .catch((error) => {
        databasePromise = null;
        throw error;
      });
  }

  return databasePromise;
};

export const initializeFavoritesDatabase = async () => {
  await getDatabase();
};

export const getFavorites = async () => {
  const database = await getDatabase();

  return database.getAllAsync<FavoriteMovie>(
    "SELECT id, title, overview, genre FROM favorites ORDER BY title COLLATE NOCASE",
  );
};

export const getFavoriteIds = async () => {
  const database = await getDatabase();
  const rows = await database.getAllAsync<{ id: number }>(
    "SELECT id FROM favorites",
  );

  return rows.map(({ id }) => id);
};

export const addFavorite = async (movie: FavoriteMovie) => {
  const database = await getDatabase();

  await database.runAsync(
    `INSERT OR REPLACE INTO favorites (id, title, overview, genre)
     VALUES (?, ?, ?, ?)`,
    movie.id,
    movie.title,
    movie.overview,
    movie.genre,
  );
};

export const removeFavorite = async (id: number) => {
  const database = await getDatabase();

  await database.runAsync("DELETE FROM favorites WHERE id = ?", id);
};
