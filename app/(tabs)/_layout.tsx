import { useAuth } from "@/context/useAuth";
import { Tabs } from "expo-router";
import { Pressable, Text } from "react-native";

export default function TabsLayout() {
  const { logout } = useAuth();

  return (
    <Tabs
      screenOptions={{
        headerRight: () => (
          <Pressable onPress={logout}>
            <Text>Sair</Text>
          </Pressable>
        ),
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Populares" }} />
      <Tabs.Screen name="favorites" options={{ title: "Favoritos" }} />
      <Tabs.Screen name="profile" options={{ title: "Perfil" }} />
    </Tabs>
  );
}
