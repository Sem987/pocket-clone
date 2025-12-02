import { ScrollView, Text } from "react-native";

export default function Home() {
  return (
    <ScrollView
      contentContainerStyle={{ flex: 1 }}
      contentInsetAdjustmentBehavior="automatic"
    >
      <Text>Home</Text>
    </ScrollView>
  );
}
