import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

const Index = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Acesse o app para ver os filmes </Text>
      <View style={styles.inputContent}>
        <TextInput
          placeholder="mail@mail.com"
          onChangeText={setEmail}
          value={email}
          style={styles.input}
        />
        <TextInput
          placeholder="password"
          secureTextEntry={true}
          onChangeText={setPassword}
          value={password}
          style={styles.input}
        />
        <Pressable>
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
