import { Text, View, StyleSheet, ScrollView } from "react-native";

export default function Index() {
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
