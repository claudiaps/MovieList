import api from "@/services/api";
import { useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Text, View } from "react-native";

type Movie = {
  title: string;
  overview: string;
  id: number;
  genre_ids: number[];
};

const MovieDetails = () => {
  const { id } = useLocalSearchParams();
  const [movieDetails, setMovieDetails] = useState();
  const [loading, setLoading] = useState(false);

  const requestMovieDetails = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await api.get<Movie>(`/movie/${id}`);
      console.log(data);
      setMovieDetails(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    requestMovieDetails();
  }, []);

  return (
    <View>
      <Text>Movie Details {id}</Text>
      <Text>{movieDetails?.title}</Text>
    </View>
  );
};

export default MovieDetails;
