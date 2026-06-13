import MovieCard from "@/components/MovieCard";
import { getFavorites, removeFavorite } from "@/database/favorites";
import { FavoriteMovie } from "@/types/movie";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";

const Favorites = () => {
  const [favorites, setFavorites] = useState<FavoriteMovie[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = useCallback(async () => {
    try {
      setLoading(true);
      setFavorites(await getFavorites());
    } catch (error) {
      console.error("Failed to load favorite movies", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [loadFavorites]),
  );

  const handleRemoveFavorite = useCallback(async (id: number) => {
    try {
      await removeFavorite(id);
      setFavorites((currentFavorites) =>
        currentFavorites.filter((movie) => movie.id !== id),
      );
    } catch (error) {
      console.error("Failed to remove favorite movie", error);
    }
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" style={styles.loading} />;
  }

  return (
    <FlatList
      contentContainerStyle={[
        styles.list,
        favorites.length === 0 && styles.emptyList,
      ]}
      data={favorites}
      keyExtractor={(item) => String(item.id)}
      ListEmptyComponent={
        <View>
          <Text>No favorite movies saved yet.</Text>
        </View>
      }
      renderItem={({ item }) => (
        <MovieCard
          title={item.title}
          description={item.overview}
          genre={item.genre}
          id={item.id}
          actionIcon="delete"
          actionLabel={`Remove ${item.title} from favorites`}
          onActionPress={() => handleRemoveFavorite(item.id)}
        />
      )}
    />
  );
};

export default Favorites;

const styles = StyleSheet.create({
  loading: {
    flex: 1,
  },
  list: {
    padding: 12,
  },
  emptyList: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
