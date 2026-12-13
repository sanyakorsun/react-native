import { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/context/ThemeContext";
import { useTodos } from "@/context/TodoContext";
import type { ThemeColors } from "@/types";

type IconName = keyof typeof Ionicons.glyphMap;

interface StatCard {
  key: string;
  label: string;
  value: string;
  icon: IconName;
  color: string;
}

export default function StatsScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { todos } = useTodos();

  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const active = todos.filter((t) => !t.completed).length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  const cards: StatCard[] = [
    {
      key: "total",
      label: "Всього завдань",
      value: String(total),
      icon: "list-outline",
      color: colors.primary,
    },
    {
      key: "active",
      label: "Активні",
      value: String(active),
      icon: "hourglass-outline",
      color: "#f59e0b",
    },
    {
      key: "completed",
      label: "Виконані",
      value: String(completed),
      icon: "checkmark-circle-outline",
      color: colors.success,
    },
    {
      key: "percent",
      label: "Відсоток виконання",
      value: `${percent}%`,
      icon: "trending-up-outline",
      color: "#06b6d4",
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <View style={styles.container}>
        <Text style={styles.title}>Статистика</Text>
        <View style={styles.grid}>
          {cards.map((card) => (
            <View key={card.key} style={styles.card}>
              <View style={[styles.iconWrap, { backgroundColor: card.color + "22" }]}>
                <Ionicons name={card.icon} size={26} color={card.color} />
              </View>
              <Text style={[styles.value, { color: card.color }]}>
                {card.value}
              </Text>
              <Text style={styles.label}>{card.label}</Text>
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.bg,
    },
    container: {
      flex: 1,
      padding: 20,
    },
    title: {
      fontSize: 26,
      fontWeight: "700",
      color: colors.text,
      textAlign: "center",
      marginBottom: 24,
    },
    grid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 12,
    },
    card: {
      width: "48%",
      flexGrow: 1,
      backgroundColor: colors.surface,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 18,
      alignItems: "center",
    },
    iconWrap: {
      width: 52,
      height: 52,
      borderRadius: 26,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 12,
    },
    value: {
      fontSize: 32,
      fontWeight: "700",
      marginBottom: 4,
    },
    label: {
      fontSize: 14,
      color: colors.textMuted,
      textAlign: "center",
    },
  });
