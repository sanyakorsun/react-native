import { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import type { ThemeColors } from "@/types";

interface HeaderProps {
  totalCount: number;
  completedCount: number;
}

export default function Header({ totalCount, completedCount }: HeaderProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.header}>
      <View style={styles.titleGroup}>
        <Text style={styles.icon}>📝</Text>
        <Text style={styles.title}>Мій Список Завдань Після OTA оновлення</Text>
      </View>
      <Text style={styles.subtitle}>
        {totalCount > 0
          ? `Виконано ${completedCount} з ${totalCount} завдань`
          : "Додайте своє перше завдання"}
      </Text>
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    header: {
      marginBottom: 24,
      alignItems: "center",
    },
    titleGroup: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 12,
      marginBottom: 6,
    },
    icon: {
      fontSize: 32,
    },
    title: {
      fontSize: 26,
      fontWeight: "700",
      color: colors.text,
    },
    subtitle: {
      color: colors.textMuted,
      fontSize: 15,
    },
  });
