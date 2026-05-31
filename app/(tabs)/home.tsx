import Button from "@/components/Button";
import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-white px-6">
      <Text className="text-2xl font-bold text-slate-900">Home</Text>
      <Text className="mt-3 text-center text-base text-slate-600">
        Welcome to your Mwalimufy dashboard.
      </Text>
      <Link href="/" asChild>
        <Button label="Open onboarding" size="lg" className="mt-8" />
      </Link>
    </View>
  );
}
