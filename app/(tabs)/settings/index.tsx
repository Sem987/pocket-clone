import { useAuth, useUser } from "@clerk/clerk-expo";
import { Link } from "expo-router";
import { Button, ScrollView, Text } from "react-native";

export default function Settings() {
  const { isSignedIn, signOut } = useAuth();
  const { user } = useUser();

  return (
    <ScrollView
      contentContainerStyle={{ flex: 1 }}
      contentInsetAdjustmentBehavior="automatic"
    >
      <Text>Your account: {user?.emailAddresses[0]?.emailAddress}</Text>
      {isSignedIn ? (
        <Button
          title="Sign out"
          onPress={() => {
            signOut();
          }}
        />
      ) : (
        <Link href="/" replace asChild>
            <Button title="Sign up or Sign in"/>
        </Link>
      )}
    </ScrollView>
  );
}
