import { useAuth } from "@/context/useAuth";
import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const API_TOKEN = process.env.EXPO_PUBLIC_API_TOKEN;

const getMovieIdFromUrl = (url: string) => {
  const { hostname, path } = Linking.parse(url);
  const route = [hostname, path].filter(Boolean).join("/");
  const match = route.match(/^movie\/(\d+)$/);

  return match?.[1] ?? null;
};

const Index = () => {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState("");
  const [pendingMovieId, setPendingMovieId] = useState<string | null>(null);

  useEffect(() => {
    const captureMovieLink = (url: string | null) => {
      if (url) {
        setPendingMovieId(getMovieIdFromUrl(url));
      }
    };

    Linking.getInitialURL().then(captureMovieLink);
    const subscription = Linking.addEventListener("url", ({ url }) => {
      captureMovieLink(url);
    });

    return () => subscription.remove();
  }, []);

  const handleLogin = async () => {
    try {
      setLoading(true);

      if (!API_TOKEN) {
        throw new Error("EXPO_PUBLIC_API_TOKEN is not configured");
      }

      await login(API_TOKEN);

      if (pendingMovieId) {
        router.replace({
          pathname: "/movie/[id]",
          params: { id: pendingMovieId },
        });
      } else {
        router.replace("/(tabs)");
      }
    } catch (error) {
      console.error("Login failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Acesse o app para ver os filmes </Text>
      <View style={styles.inputContent}>
        <TextInput
          placeholder="mail@mail.com"
          onChangeText={setEmail}
          value={email}
          style={styles.input}
          editable={!loading}
        />
        <TextInput
          placeholder="password"
          secureTextEntry={true}
          onChangeText={setPassword}
          value={password}
          style={styles.input}
          editable={!loading}
        />
        <Pressable onPress={handleLogin}>
          {loading && <ActivityIndicator size={"small"} color="#fff" />}
          <Text style={styles.loginButton}>Entrar</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  loginButton: {
    backgroundColor: "#6528a2",
    color: "#fff",
    padding: 12,
    borderRadius: 8,
    textAlign: "center",
    fontSize: 20,
  },
  inputContent: {
    gap: 12,
    marginTop: 24,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 16,
  },
  headerText: {
    fontSize: 32,
  },
  input: {
    borderColor: "#868585",
    borderWidth: 1,
    padding: 18,
    borderRadius: 8,
    fontSize: 18,
  },
});

export default Index;
