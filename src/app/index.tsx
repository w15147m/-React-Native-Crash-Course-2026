import { brand, modelName, osVersion } from "expo-device";
import { Platform, StyleSheet, Text, View } from "react-native";
export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Running on :{Platform.OS}</Text>
      <Text>Device Model :{modelName}</Text>
      <Text>Device Brand :{brand}</Text>
      <Text>Device Brand :{osVersion}</Text>

      <Text>Edit src/app/index.tsx to edit this screen.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
