import { useAuth } from "@/context/useAuth";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const MOCK_TOKEN = process.env.EXPO_PUBLIC_API_TOKEN || "mock-token";

const Index = () => {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      setLoading(true);
      new Promise(async (resolve) => await setTimeout(resolve, 2000));
      await login(MOCK_TOKEN);
      router.replace("/(tabs)");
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
