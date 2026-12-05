import { StyleSheet, Text, View } from "react-native";
import { Button, TextInput } from "react-native-paper";
import { authClient } from "@/lib/auth-client";
import { useState } from "react";
import { Link, router } from "expo-router";
import Toast from "react-native-toast-message";

const LoginComponent = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const response = await authClient.signIn.email({
        email,
        password,
      });
      if (response.error) {
        Toast.show({
          type: "error",
          text1: response.error.message || "Login failed",
        });
        return;
      } else {
        console.log(response.data);
        Toast.show({
          type: "success",
          text1: "Login successful!",
        });
        router.push("/(tabs)");
      }
    } catch (e) {
      console.error("Login failed:", e);
    }
  };

  return (
    <View style={styles.main}>
      <View style={styles.item}>
        <Text>Email Address</Text>
        <TextInput
          placeholder="user@example.com"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
      </View>
      <View style={styles.item}>
        <Text>Password</Text>
        <TextInput
          placeholder="SuperSecurePassword1234!"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
      </View>
      <Button mode="contained" onPress={handleLogin}>
        Login
      </Button>
      <Link href="/signup">
        <Text style={styles.text}>Create an Account</Text>
      </Link>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    display: "flex",
    flexDirection: "column",
    gap: 15,
    padding: 15,
  },

  item: {
    display: "flex",
    flexDirection: "column",
    gap: 5,
  },

  text: {
    textAlign: "center",
  },
});

export default LoginComponent;
