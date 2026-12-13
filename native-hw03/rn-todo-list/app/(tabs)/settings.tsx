import { useMemo } from "react";
import {
  Alert,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/context/ThemeContext";
import { useTodos } from "@/context/TodoContext";
import type { ThemeColors } from "@/types";

export default function SettingsScreen() {
  const { colors, isDarkMode, toggleTheme } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { clearCompleted, clearAll } = useTodos();

  const handleClearCompleted = () => {
    Alert.alert(
      "Очистити виконані",
      "Видалити всі виконані завдання?",
      [
        { text: "Скасувати", style: "cancel" },
        { text: "Видалити", style: "destructive", onPress: clearCompleted },
      ],
    );
  };

  const handleClearAll = () => {
    Alert.alert(
      "Видалити всі завдання",
      "Ця дія незворотна. Видалити всі завдання?",
      [
        { text: "Скасувати", style: "cancel" },
        { text: "Видалити", style: "destructive", onPress: clearAll },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <View style={styles.container}>
        <Text style={styles.title}>Налаштування</Text>

        <Text style={styles.sectionTitle}>Тема оформлення</Text>
        <View style={styles.section}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons
                name={isDarkMode ? "moon" : "sunny"}
                size={22}
                color={colors.primary}
              />
              <Text style={styles.rowText}>
                {isDarkMode ? "Темна тема" : "Світла тема"}
              </Text>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#ffffff"
            />
          </View>
        </View>

        <Text style={styles.sectionTitle}>Дії із завданнями</Text>
        <View style={styles.section}>
          <TouchableOpacity style={styles.row} onPress={handleClearCompleted}>
            <View style={styles.rowLeft}>
              <Ionicons
                name="checkmark-done-outline"
                size={22}
                color={colors.success}
              />
              <Text style={styles.rowText}>Очистити виконані завдання</Text>
            </View>
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.row} onPress={handleClearAll}>
            <View style={styles.rowLeft}>
              <Ionicons name="trash-outline" size={22} color={colors.danger} />
              <Text style={[styles.rowText, { color: colors.danger }]}>
                Видалити всі завдання
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Про додаток</Text>
        <View style={styles.section}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons
                name="information-circle-outline"
                size={22}
                color={colors.primary}
              />
              <Text style={styles.rowText}>Мій Список Завдань</Text>
            </View>
            <Text style={styles.version}>v2.0.0</Text>
          </View>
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
    sectionTitle: {
      fontSize: 13,
      fontWeight: "600",
      color: colors.textMuted,
      textTransform: "uppercase",
      marginBottom: 8,
      marginLeft: 4,
    },
    section: {
      backgroundColor: colors.surface,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: 22,
      overflow: "hidden",
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 14,
      paddingHorizontal: 16,
    },
    rowLeft: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      flexShrink: 1,
    },
    rowText: {
      fontSize: 16,
      color: colors.text,
    },
    divider: {
      height: 1,
      backgroundColor: colors.border,
    },
    version: {
      fontSize: 15,
      color: colors.textMuted,
    },
  });
