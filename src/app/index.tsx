import { brand, modelName, osVersion } from "expo-device";
import { Platform, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={style.container}
      className="flex-1 items-center justify-center bg-slate-100 px-6 "
    >
      <Text
        style={style.container}
        className="text-zinc-100 mb-2 text-lg font-semibold "
      >
        Running on: {Platform.OS}
      </Text>
      <Text className="text-zinc-100 mb-2 text-base ">
        Device Model: {modelName ?? "Unknown"}
      </Text>
      <Text className="text-zinc-100 mb-2 text-base ">
        Device Brand: {brand ?? "Unknown"}
      </Text>
      <Text className="text-zinc-100 mb-2 text-base ">
        OS Version: {osVersion ?? "Unknown"}
      </Text>
      <Text className="text-zinc-100 mt-4 text-sm ">
        Edit src/app/index.tsx to edit this screen.
      </Text>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    backgroundColor: "#1a1a2e",
  },
});
