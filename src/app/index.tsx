import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.main}>
      <Text>Angelito</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  main: {
    padding: 24,
  },
});
