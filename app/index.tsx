import { COLORS } from "@/utils/Colors";
import { useSSO } from "@clerk/clerk-expo";
import { OAuthStrategy } from "@clerk/types";
import AntDesign from "@expo/vector-icons/AntDesign";
import { Link, useRouter } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";

export default function Index() {
  const { startSSOFlow } = useSSO();
  const router = useRouter();

  const openLink = () => {
    WebBrowser.openBrowserAsync(
      "https://en.wikipedia.org/wiki/Terms_of_service"
    );
  };

  const handleSocialSignin = async (provider: string) => {
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: provider as OAuthStrategy,
      });
      if (createdSessionId) {
        setActive?.({
          session: createdSessionId,
          navigate: async ({session}) => {
            console.log('NAVIGATE INSIDE');
          }
        })
        router.replace("/(tabs)/home")
      } else {
        console.log("No session created");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    // <Redirect href={'/(tabs)/home'} />

    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <View style={styles.header}>
        <View style={styles.logo}>
          <Image
            source={require("@/assets/images/pocket-logo.png")}
            style={styles.logoIcon}
          />
        </View>
        <Text style={styles.title}> Login </Text>
      </View>

      <View style={styles.buttonSection}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => handleSocialSignin("oauth_apple")}
        >
          <AntDesign name="apple" size={20} color="black" />
          <Text style={styles.buttonText}>Sign in with Apple</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => handleSocialSignin("oauth_google")}
        >
          <AntDesign name="google" size={20} color="black" />
          <Text style={styles.buttonText}>Sign in with Google</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.divider}>
        <View style={styles.line} />
        <Text style={styles.orText}>OR</Text>
        <View style={styles.line} />
      </View>

      <View style={styles.emailSection}>
        <TextInput
          style={styles.emailInput}
          placeholder="Email"
          placeholderTextColor={"#999"}
          autoCapitalize="none"
          autoComplete="email"
          autoCorrect={false}
          keyboardType="email-address"
        />
        <TouchableOpacity style={styles.nexButton}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>

        <Link href={"/(tabs)/home"} replace asChild>
          <TouchableOpacity style={{ marginTop: 16, alignSelf: "center" }}>
            <Text style={{ color: COLORS.secondary, fontWeight: "bold" }}>
              Skip for now
            </Text>
          </TouchableOpacity>
        </Link>
      </View>

      <View style={styles.footer}>
        <Text style={styles.termsText}>
          By signing up, you agree to our{" "}
          <Text onPress={openLink} style={styles.link}>
            Terms, Data Policy
          </Text>{" "}
          and <Text style={styles.link}>Privacy Policy</Text>.
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: 30,
    paddingTop: 80,
  },
  header: {
    alignItems: "center",
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 30,
  },
  logoIcon: {
    width: 80,
    height: 80,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: COLORS.textDark,
    marginBottom: 30,
  },
  buttonSection: {
    gap: 10,
  },
  buttonText: {
    fontSize: 16,
  },
  button: {
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    borderColor: COLORS.border,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 30,
    gap: 10,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  orText: {
    color: COLORS.textLight,
    fontSize: 16,
  },
  emailSection: {
    marginBottom: 30,
  },
  emailInput: {
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  nexButton: {
    backgroundColor: COLORS.secondary,
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  nextButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "bold",
  },
  footer: {
    marginTop: 20,
  },
  termsText: {
    fontSize: 12,
    color: COLORS.textGray,
    textAlign: "center",
    lineHeight: 18,
  },
  link: {
    color: COLORS.primary,
    textDecorationLine: "underline",
  },
});
