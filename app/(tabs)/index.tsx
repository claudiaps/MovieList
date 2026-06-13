import MovieCard from "@/components/MovieCard";
import api from "@/services/api";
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

  const requestGenres = useCallback(async () => {
    try {
      const { data } = await api.get<GenresRequest>("/genre/movie/list");
      setGenres(data?.genres);
    } catch (error) {
      console.error(error);
    }
  }, []);

  const requestMovies = useCallback(async () => {
    try {
      setLoading(true);
      const query = filter ? "/search/movie" : "/movie/popular";
      const { data } = await api.get<MoviesRequest>(query, {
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
  }, [filter]);

  useEffect(() => {
    requestMovies();
    requestGenres();
  }, []);

  const getGenreName = useCallback(
    (genreId: number) => {
      const name = genres.find((genre) => genre.id === genreId)?.name;
      return name || "Unknown";
    },
    [genres],
  );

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
            <Pressable onPress={requestMovies}>
              <Text>Buscar</Text>
            </Pressable>
          </View>
        }
        renderItem={({ item }) => (
          <MovieCard
            title={item.title}
            description={item.overview}
            genre={getGenreName(item.genre_ids[0])}
            id={item.id}
          />
        )}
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
