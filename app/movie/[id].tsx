import api from "@/services/api";
import { MovieDetails as MovieDetailsType } from "@/types/movie";
import { useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const POSTER_BASE_URL = "https://image.tmdb.org/t/p/w500";

const MovieDetails = () => {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const movieId = Array.isArray(id) ? id[0] : id;
  const isValidMovieId = !!movieId && /^\d+$/.test(movieId);

  const [movie, setMovie] = useState<MovieDetailsType | null>(null);
  const [loading, setLoading] = useState(isValidMovieId);
  const [error, setError] = useState<string | null>(null);

  const requestMovieDetails = useCallback(async () => {
    if (!isValidMovieId) {
      setError("Invalid movie ID.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const { data } = await api.get<MovieDetailsType>(`/movie/${movieId}`);
      setMovie(data);
    } catch (requestError) {
      console.error("Failed to load movie details", requestError);
      setError("Unable to load this movie. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [isValidMovieId, movieId]);

  useEffect(() => {
    requestMovieDetails();
  }, [requestMovieDetails]);

  if (loading) {
    return <ActivityIndicator size="large" style={styles.centered} />;
  }

  if (error || !movie) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error ?? "Movie not found."}</Text>
        {isValidMovieId && (
          <Pressable onPress={requestMovieDetails} style={styles.retryButton}>
            <Text style={styles.retryButtonText}>Try again</Text>
          </Pressable>
        )}
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {movie.poster_path && (
        <Image
          accessibilityLabel={`${movie.title} poster`}
          source={{ uri: `${POSTER_BASE_URL}${movie.poster_path}` }}
          style={styles.poster}
        />
      )}

      <Text style={styles.title}>{movie.title}</Text>

      <View style={styles.metadata}>
        {movie.release_date && <Text>{movie.release_date.slice(0, 4)}</Text>}
        {movie.runtime > 0 && <Text>{movie.runtime} min</Text>}
        <Text>{movie.vote_average.toFixed(1)} / 10</Text>
      </View>

      {movie.genres.length > 0 && (
        <Text style={styles.genres}>
          {movie.genres.map((genre) => genre.name).join(" · ")}
        </Text>
      )}

      <Text style={styles.overview}>
        {movie.overview || "No overview available."}
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    padding: 24,
  },
  container: {
    padding: 16,
    gap: 16,
  },
  errorText: {
    color: "#8a1c1c",
    fontSize: 16,
    textAlign: "center",
  },
  genres: {
    color: "#6528a2",
    fontWeight: "600",
  },
  metadata: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },
  overview: {
    color: "#494949",
    fontSize: 16,
    lineHeight: 24,
  },
  poster: {
    width: "100%",
    aspectRatio: 2 / 3,
    borderRadius: 12,
    backgroundColor: "#e0e0e0",
  },
  retryButton: {
    backgroundColor: "#6528a2",
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  retryButtonText: {
    color: "#ffffff",
    fontWeight: "600",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
});

export default MovieDetails;
