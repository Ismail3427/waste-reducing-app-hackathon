import { router, Stack } from "expo-router";
import { PaperProvider } from "react-native-paper";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "react-native-paper";
import Toast from "react-native-toast-message";
import { authClient } from "@/lib/auth-client";

export default function RootLayout() {
  const insets = useSafeAreaInsets();
  const { data: session } = authClient.useSession();

  return (
    <>
      <PaperProvider>
        <Stack>
          <Stack.Screen
            name="(tabs)"
            options={{
              title: "Home",
              headerShown: true,
              headerTransparent: false,
              header: () => (
                <>
                  <View
                    style={{ ...stylesheet.header, paddingTop: insets.top + 5 }}
                  >
                    <View>
                      <Button mode="contained">Welcome Back</Button>
                    </View>
                    <View>
                      {session ? (
                        <Button
                          mode="contained"
                          onPress={async () => {
                            await authClient.signOut();
                            router.replace("/(tabs)");
                          }}
                        >
                          Hello, {session.user.name.split(" ")[0]}
                        </Button>
                      ) : (
                        <Button
                          mode="contained"
                          onPress={() => router.push("/login")}
                        >
                          Sign In
                        </Button>
                      )}
                    </View>
                  </View>
                </>
              ),
            }}
          />
          <Stack.Screen
            name="login"
            options={{
              title: "Login",
              headerShown: true,
              headerTransparent: false,
            }}
          />
          <Stack.Screen
            name="signup"
            options={{
              title: "Sign Up",
              headerShown: true,
              headerTransparent: false,
            }}
          />
        </Stack>
      </PaperProvider>
      <Toast />
    </>
  );
}

const stylesheet = StyleSheet.create({
  header: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingLeft: 25,
    paddingRight: 25,
  },
});
