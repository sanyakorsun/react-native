import { Link } from "expo-router";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "@/colors";

type Skill = {
  id: string;
  icon: string;
  title: string;
};

const skills: Skill[] = [
  { id: "1", icon: "🤸", title: "Вмію віджиматися на руках" },
  { id: "2", icon: "🏠", title: "Люблю клеїти шпалери" },
  { id: "3", icon: "🎤", title: "Співаю пісні Майкла Джексона" },
  { id: "4", icon: "📱", title: "Ще не придумав, но щось точно вмію" },
];

function Header() {
  return (
    <View style={styles.header}>
      <Link href="/" style={styles.backLink}>
        ← На головну
      </Link>

      <Image
        style={styles.avatar}
        source={require("@/assets/images/avatar.jpg")}
      />
      <Text style={styles.title}>Саша Корсун</Text>
      <Text style={styles.subtitle}>Вінниця · студент IT STEP</Text>

      <View style={styles.aboutCard}>
        <Text style={styles.aboutText}>
          Мене звати Саша, я живу у Вінниці. Люблю футбол, тренування в
          спортзалі та перегляд Формули 1. React Native вивчаю, бо це
          передбачено навчальною програмою IT STEP, і мені цікаво створювати
          власні мобільні застосунки.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Навички та інтереси</Text>
    </View>
  );
}

export default function AboutPage() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={skills}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={Header}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardIcon}>{item.icon}</Text>
            <Text style={styles.skillTitle}>{item.title}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    padding: 20,
    gap: 12,
  },
  header: {
    alignItems: "center",
    gap: 12,
    marginBottom: 4,
  },
  backLink: {
    alignSelf: "flex-start",
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
  },
  avatar: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 4,
    borderColor: colors.accent,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: colors.text,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: colors.muted,
    textAlign: "center",
  },
  aboutCard: {
    alignSelf: "stretch",
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  aboutText: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.text,
    textAlign: "justify",
  },
  sectionTitle: {
    alignSelf: "flex-start",
    fontSize: 22,
    fontWeight: "bold",
    color: colors.primary,
    marginTop: 6,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 5,
    borderLeftColor: colors.accent,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardIcon: {
    fontSize: 28,
  },
  skillTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
});
