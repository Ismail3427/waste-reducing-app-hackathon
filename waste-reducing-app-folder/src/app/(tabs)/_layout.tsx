import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";


export default function RootTabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{ title: "Home Page", headerShown: false, tabBarIcon: ({ focused }) => <Ionicons name={focused ? "home" : "home-outline"} size={24} /> }}
      />
      <Tabs.Screen
        name="account"
        options={{ title: "Account Page", headerShown: false, tabBarIcon: ({ focused }) => <Ionicons name={focused ? "person" : "person-outline"} size={24} /> }}
      />
    </Tabs>
  );
}
