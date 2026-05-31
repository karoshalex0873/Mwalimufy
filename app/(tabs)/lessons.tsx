import { Text, View } from "react-native";

export default function LessonsScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-white px-6">
      <Text className="text-2xl font-bold text-slate-900">Lessons</Text>
      <Text className="mt-3 text-center text-base text-slate-600">
        Your lessons will appear here.
      </Text>
    </View>
  );
}
