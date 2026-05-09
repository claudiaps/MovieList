import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerTitle: "Popular movies",
        }}
      />
      <Stack.Screen
        name="movieDetails"
        options={{
          headerTitle: "Movie Details",
        }}
      />
    </Stack>
  );
}
