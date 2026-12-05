import { StyleSheet, Text, View } from "react-native";
import { Button, TextInput } from "react-native-paper";
import { authClient } from "@/lib/auth-client";
import { useState } from "react";
import { Link, router } from "expo-router";
import Toast from "react-native-toast-message";
import axios from "axios";

const SignupComponent = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleLogin = async () => {
    try {
      const response = await authClient.signUp.email(
        {
          email,
          password,
          name,
        },
        {
          onSuccess: async (context: any) => {
            const userId = context.data.user.id;
            const email = context.data.user.email;

            const response = await axios.post(
              "http://localhost:8000/user/create/",
              {
                id: userId,
                email,
              },
            );
            console.log("User creation response:", response.data);
          },
        },
      );
      if (response.error) {
        Toast.show({
          type: "error",
          text1: response.error.message || "Signup failed",
        });
        return;
      } else {
        console.log(response);
        const loginRes = await authClient.signIn.email({
          email,
          password,
        });
        console.log(loginRes);
        if (loginRes.error) {
          Toast.show({
            type: "error",
            text1: loginRes.error.message || "Login failed",
          });
          return;
        } else {
          console.log(loginRes);
          Toast.show({
            type: "success",
            text1: "Login successful!",
          });
          router.push("/(tabs)");
        }
      }
    } catch (e) {
      console.error("Login failed:", e);
    }
  };

  return (
    <View style={styles.main}>
      <View style={styles.item}>
        <Text>Full Name</Text>
        <TextInput
          placeholder="Test User"
          value={name}
          onChangeText={setName}
        />
      </View>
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
        Create an Account
      </Button>
      <Link href="/login">
        <Text style={styles.text}>Login</Text>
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

export default SignupComponent;
