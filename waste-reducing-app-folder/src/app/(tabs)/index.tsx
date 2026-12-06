import { createUserIdJWT } from "@/lib/functions";
import { authClient } from "@/lib/auth-client";
import axios from "axios";
import { useEffect, useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";

export default function Index() {
  const { data: session } = authClient.useSession();
  const [data, setData] = useState(null);

  useEffect(() => {
    if (session) {
      async function run() {
        const cookie = await authClient.getCookie();
        const response = await axios.post(
          `${process.env.EXPO_PUBLIC_API_URL}/cnn/get/`,
          null,
          {
            headers: {
              UserJWT: (await createUserIdJWT(cookie))!,
            },
          },
        );
        const data = response.data;
        setData(data);
      }
      run();
    } else {
      setData(null);
    }
  }, []);

  console.log(`Data: ${data}`);

  return (
    <ScrollView contentContainerStyle={styles.mainContainer}>
      <View></View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
});
