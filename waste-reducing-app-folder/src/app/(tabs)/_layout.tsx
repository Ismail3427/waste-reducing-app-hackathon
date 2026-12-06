import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { authClient } from "@/lib/auth-client";

export default function RootTabsLayout() {
  const { data: session } = authClient.useSession();
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home Page",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Ionicons name={focused ? "home" : "home-outline"} size={24} />
          ),
        }}
      />
    </Tabs>
  );
}
