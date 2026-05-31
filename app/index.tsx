import Button from "@/components/Button";
import { images } from "@/constants/images";
import { router } from "expo-router";
import { Image, ScrollView, Text, View } from "react-native";

export default function IndexScreen() {
  return (
    <View className="flex-1 bg-background">
      <ScrollView
        className="flex-1"
        contentContainerClassName="flex-grow px-lg pt-12 pb-9"
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 justify-between">
          <View className="items-center">
            <View className="h-32 w-32 items-center justify-center rounded-ds-xl bg-surface">
              <Image
                source={images.logo}
                className="h-28 w-28"
                resizeMode="contain"
                accessibilityLabel="Mwalimufy logo"
              />
            </View>

            <Text className="mt-4 text-center font-poppins-bold h1 text-text-primary">
              Mwalimufy
            </Text>
            <Text className="mt-1 text-center font-poppins-semibold text-[13px] leading-4.5 text-lingua-purple">
              Teaching made practical.
            </Text>

            <View className="mt-8 w-full items-center justify-center rounded-ds-xl bg-surface px-md py-lg">
              <Image
                source={images.onboardingTeacher}
                className="h-60 w-full"
                resizeMode="contain"
                accessibilityLabel="Teacher illustration"
              />
            </View>

            <View className="mt-7 px-sm">
              <Text className="text-center font-poppins-semibold text-md text-text-primary">
                Plan lessons, organize resources, and teach with confidence.
              </Text>
              <Text className="mt-3 text-start font-poppins  text-text-secondary">
                Mwalimufy helps Kenyan teachers move from grade and subject
                selection to schemes of work, units, lessons, and ready-to-use
                Lesson Kits for classroom delivery.
              </Text>
            </View>
          </View>

          <View className="mt-10 overflow-hidden rounded-ds-md">
            <Button
              label="Get Started"
              size="lg"
              rightIcon={
                <Text className="font-poppins-semibold text-[18px] leading-[22px] text-white">
                  {">"}
                </Text>
              }
              onPress={() => router.push("/(auth)/signUp")}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
