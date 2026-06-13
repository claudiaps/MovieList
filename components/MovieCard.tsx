import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

type MovieCardProps = {
  title: string | number | undefined;
  description: string;
  genre: string;
  id: number;
  actionIcon?: "delete" | "star" | "star-border";
  actionLabel?: string;
  onActionPress?: () => void;
};

const GenreBadge = ({ genre }: { genre: string }) => (
  <View style={styles.genreBadge}>
    <Text>{genre}</Text>
  </View>
);

const MovieCard = ({
  title,
  description,
  genre,
  id,
  actionIcon,
  actionLabel,
  onActionPress,
}: MovieCardProps) => {
  const router = useRouter();

  return (
    <View style={styles.card}>
      <Pressable
        style={styles.cardContent}
        onPress={() =>
          router.push({
            pathname: "/movie/[id]",
            params: {
              id,
            },
          })
        }
      >
        <View style={styles.cardHeader}>
          <Text style={styles.title}>{title}</Text>
          <GenreBadge genre={genre} />
        </View>
        <Text style={styles.description}>{description}</Text>
      </Pressable>

      {actionIcon && onActionPress && (
        <Pressable
          accessibilityLabel={actionLabel}
          accessibilityRole="button"
          hitSlop={8}
          onPress={onActionPress}
          style={styles.actionButton}
        >
          <MaterialIcons name={actionIcon} size={26} color="#6528a2" />
        </Pressable>
      )}
    </View>
  );
};

export default MovieCard;

const styles = StyleSheet.create({
  card: {
    padding: 12,
    backgroundColor: "#f0e1ff",
    borderRadius: 8,
    marginBottom: 12,
    position: "relative",
  },
  cardContent: {
    gap: 8,
    paddingRight: 34,
  },
  actionButton: {
    position: "absolute",
    right: 12,
    bottom: 12,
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
