import { brand, modelName, osVersion } from "expo-device";
import { Platform, Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-slate-100 px-6">
      <Text className="mb-2 text-lg font-semibold text-slate-800">
        Running on: {Platform.OS}
      </Text>
      <Text className="mb-2 text-base text-slate-700">
        Device Model: {modelName ?? "Unknown"}
      </Text>
      <Text className="mb-2 text-base text-slate-700">
        Device Brand: {brand ?? "Unknown"}
      </Text>
      <Text className="mb-2 text-base text-slate-700">
        OS Version: {osVersion ?? "Unknown"}
      </Text>
      <Text className="mt-4 text-sm text-slate-500">
        Edit src/app/index.tsx to edit this screen.
      </Text>
    </View>
  );
}
