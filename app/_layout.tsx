import migrations from "@/drizzle/migrations";
import { ClerkProvider, useAuth } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import { drizzle } from "drizzle-orm/expo-sqlite";
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import { useDrizzleStudio } from "expo-drizzle-studio-plugin";
import { Stack } from "expo-router";
import { openDatabaseSync, SQLiteProvider } from "expo-sqlite";
import { Suspense } from "react";
import { ActivityIndicator } from "react-native";
import { KeyboardProvider } from "react-native-keyboard-controller";

const DATABASE_NAME = "pocket";

const Layout = () => {
  const { isSignedIn } = useAuth();
  const db = openDatabaseSync(DATABASE_NAME);
  useDrizzleStudio(db);

  return (
    <Stack>
      <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="(modal)/success"
        options={{
          presentation: "formSheet",
          sheetAllowedDetents: [0.5],
          sheetGrabberVisible: true,
          headerShadowVisible: false,
          title: "",
        }}
      />
      <Stack.Screen
        name="(modal)/add-url"
        options={{
          presentation: "formSheet",
          sheetAllowedDetents: [0.8],
          sheetGrabberVisible: true,
          headerShadowVisible: false,
          headerShown: true,
          title: "",
        }}
      />
    </Stack>
  );
};

const RootLayout = () => {
  const expoDB = openDatabaseSync(DATABASE_NAME);
  const db = drizzle(expoDB);
  const { success, error } = useMigrations(db, migrations);
  console.log(" ~ RootLayout ~ success", success);
  console.log(" ~ RootLayout ~ error", error);

  return (
    <ClerkProvider tokenCache={tokenCache}>
      <KeyboardProvider>
        <Suspense fallback={<ActivityIndicator />}>
          <SQLiteProvider
            useSuspense
            databaseName={DATABASE_NAME}
            options={{
              enableChangeListener: true,
            }}
          >
            <Layout />
          </SQLiteProvider>
        </Suspense>
      </KeyboardProvider>
    </ClerkProvider>
  );
};

export default RootLayout;
