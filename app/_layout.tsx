import { AuthProvider, useAuth } from "@/context/useAuth";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <AuthProvider>
      <Navigator />
    </AuthProvider>
  );
}

function Navigator() {
  const { token } = useAuth();

  return (
    <Stack>
      <Stack.Protected guard={!token}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack.Protected>

      <Stack.Protected guard={!!token}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="movieDetails"
          options={{
            headerTitle: "Movie Details",
          }}
        />
      </Stack.Protected>
    </Stack>
  );
}
