import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: "Filmes Populares" }} />
      <Tabs.Screen name="favorites" options={{ title: "Meus Favoritos" }} />
    </Tabs>
  );
}
