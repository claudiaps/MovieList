import axios from "axios";
import { useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Text, View } from "react-native";

const MovieDetails = () => {
  const { id } = useLocalSearchParams();
  const [movieDetails, setMovieDetails] = useState();
  const [loading, setLoading] = useState(false);

  const requestMovieDetails = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        `https://api.themoviedb.org/3/movie/${id}`,
        {
          params: {
            api_key: "c934b5a3773fb0fbe9e646d5fda7e2ae",
          },
        },
      );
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
    </View>
  );
};

export default MovieDetails;
