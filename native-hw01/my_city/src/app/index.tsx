import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "@/colors";

export default function HomePage() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.emoji}>🏙️</Text>
        <Text style={styles.title}>Саша Корсун</Text>
        <Text style={styles.subtitle}>Моя візитівка та улюблене місто</Text>

        <View style={styles.buttons}>
          <Link href="/city" style={styles.button}>
            <Text style={styles.buttonText}>📍 Моє місто</Text>
          </Link>
          <Link href="/about" style={[styles.button, styles.buttonAccent]}>
            <Text style={[styles.buttonText, styles.buttonAccentText]}>
              🙋 Про мене
            </Text>
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 12,
  },
  emoji: {
    fontSize: 64,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: colors.text,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: colors.muted,
    textAlign: "center",
    marginBottom: 24,
  },
  buttons: {
    alignSelf: "stretch",
    gap: 14,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 14,
    textAlign: "center",
    overflow: "hidden",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  buttonAccent: {
    backgroundColor: colors.accent,
  },
  buttonAccentText: {
    color: colors.text,
  },
});
