import MovieCard from "@/components/MovieCard";
import { addFavorite, getFavoriteIds } from "@/database/favorites";
import api from "@/services/api";
import { FavoriteMovie } from "@/types/movie";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type Movie = {
  title: string;
  overview: string;
  id: number;
  genre_ids: number[];
};

type MoviesRequest = {
  page: number;
  results: Movie[];
};

type Genres = {
  id: number;
  name: string;
};

type GenresRequest = {
  genres: Genres[];
};

export default function Index() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [genres, setGenres] = useState<Genres[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("");
  const [favoriteIds, setFavoriteIds] = useState<Set<number>>(new Set());

  const loadFavoriteIds = useCallback(async () => {
    try {
      const ids = await getFavoriteIds();
      setFavoriteIds(new Set(ids));
    } catch (error) {
      console.error("Failed to load favorite movies", error);
    }
  }, []);

  const requestGenres = useCallback(async () => {
    try {
      const { data } = await api.get<GenresRequest>("/genre/movie/list");
      setGenres(data?.genres);
    } catch (error) {
      console.error(error);
    }
  }, []);

  const requestMovies = useCallback(async (filter = "") => {
    try {
      setLoading(true);
      const endpoint = filter ? "/search/movie" : "/movie/popular";
      const { data } = await api.get<MoviesRequest>(endpoint, {
        params: {
          query: filter,
        },
      });
      setMovies(data?.results);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    requestMovies();
    requestGenres();
  }, [requestGenres, requestMovies]);

  useFocusEffect(
    useCallback(() => {
      loadFavoriteIds();
    }, [loadFavoriteIds]),
  );

  const getGenreName = useCallback(
    (genreId: number) => {
      const name = genres.find((genre) => genre.id === genreId)?.name;
      return name || "Unknown";
    },
    [genres],
  );

  const handleAddFavorite = useCallback(async (movie: FavoriteMovie) => {
    try {
      await addFavorite(movie);
      setFavoriteIds((currentIds) => new Set(currentIds).add(movie.id));
    } catch (error) {
      console.error("Failed to add favorite movie", error);
    }
  }, []);

  if (loading) {
    return <ActivityIndicator size={"large"} />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={movies}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <TextInput
              placeholder="Buscar filme"
              onChangeText={setFilter}
              value={filter}
              style={styles.inputContainer}
            />
            <Pressable onPress={() => requestMovies(filter.trim())}>
              <Text>Buscar</Text>
            </Pressable>
          </View>
        }
        renderItem={({ item }) => {
          const genre = getGenreName(item.genre_ids[0]);
          const isFavorite = favoriteIds.has(item.id);

          return (
            <MovieCard
              title={item.title}
              description={item.overview}
              genre={genre}
              id={item.id}
              actionIcon={isFavorite ? "star" : "star-border"}
              actionLabel={
                isFavorite
                  ? `${item.title} is saved as a favorite`
                  : `Add ${item.title} to favorites`
              }
              onActionPress={() =>
                handleAddFavorite({
                  id: item.id,
                  title: item.title,
                  overview: item.overview,
                  genre,
                })
              }
            />
          );
        }}
        keyExtractor={(item) => String(item.id)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
  },
  inputContainer: {
    marginVertical: 12,
    borderColor: "#868585",
    borderWidth: 1,
    padding: 16,
    borderRadius: 8,
    flex: 1,
  },
  listHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
});
