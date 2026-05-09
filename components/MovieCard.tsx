import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

type MovieCardProps = {
  title: string | number | undefined;
  description: string;
  genre: string;
  id: number;
};

const GenreBadge = ({ genre }: { genre: string }) => (
  <View style={styles.genreBadge}>
    <Text>{genre}</Text>
  </View>
);

const MovieCard = ({ title, description, genre, id }: MovieCardProps) => {
  const router = useRouter();

  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/movieDetails",
          params: {
            id,
          },
        })
      }
    >
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.title}>{title}</Text>
          <GenreBadge genre={genre} />
        </View>
        <Text style={styles.description}>{description}</Text>
      </View>
    </Pressable>
  );
};

export default MovieCard;

const styles = StyleSheet.create({
  card: {
    padding: 12,
    backgroundColor: "#f0e1ff",
    borderRadius: 8,
    gap: 8,
    marginBottom: 12,
  },
  title: {
    fontWeight: "bold",
    fontSize: 18,
  },
  description: {
    color: "#494949",
  },
  cardHeader: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    justifyContent: "space-between",
  },
  genreBadge: {
    borderWidth: 1,
    borderColor: "#31003e",
    borderRadius: 16,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
});
