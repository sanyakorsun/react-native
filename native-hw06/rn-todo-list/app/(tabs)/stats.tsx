import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import Animated, {
  Easing,
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useFocusEffect } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useTheme } from "@/context/ThemeContext";

export default function StatsScreen() {
  const { colors } = useTheme();

  // Реактивна статистика з Convex
  const stats = useQuery(api.todos.getStats);

  // focusKey перезапускає каскад і прогрес-бар при кожному відкритті вкладки
  const [focusKey, setFocusKey] = useState(0);
  const progress = useSharedValue(0);
  const percentage = stats?.percentage;

  useFocusEffect(
    useCallback(() => {
      progress.value = 0;
      setFocusKey((k) => k + 1);
    }, [progress]),
  );

  useEffect(() => {
    if (percentage === undefined) return;
    progress.value = withTiming(percentage, {
      duration: 600,
      easing: Easing.out(Easing.cubic),
    });
  }, [percentage, focusKey, progress]);

  const animatedBarStyle = useAnimatedStyle(() => ({
    width: `${progress.value}%`,
  }));

  if (stats === undefined) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.bg }]}
      edges={["top"]}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>
          📊 Статистика
        </Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          Аналітика завдань у реальному часі
        </Text>

        <View style={styles.grid}>
          {/* Картка 1: Всього */}
          <Animated.View
            key={`card0-${focusKey}`}
            entering={FadeInDown.delay(0).duration(350)}
            style={[
              styles.card,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Ionicons name="list" size={28} color={colors.primary} />
            <Text style={[styles.cardValue, { color: colors.text }]}>
              {stats.total}
            </Text>
            <Text style={[styles.cardLabel, { color: colors.textMuted }]}>
              Всього завдань
            </Text>
          </Animated.View>

          {/* Картка 2: Активні */}
          <Animated.View
            key={`card1-${focusKey}`}
            entering={FadeInDown.delay(90).duration(350)}
            style={[
              styles.card,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Ionicons name="time" size={28} color="#F59E0B" />
            <Text style={[styles.cardValue, { color: colors.text }]}>
              {stats.active}
            </Text>
            <Text style={[styles.cardLabel, { color: colors.textMuted }]}>
              В процесі
            </Text>
          </Animated.View>

          {/* Картка 3: Виконані */}
          <Animated.View
            key={`card2-${focusKey}`}
            entering={FadeInDown.delay(180).duration(350)}
            style={[
              styles.card,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Ionicons
              name="checkmark-done-circle"
              size={28}
              color={colors.success}
            />
            <Text style={[styles.cardValue, { color: colors.text }]}>
              {stats.completed}
            </Text>
            <Text style={[styles.cardLabel, { color: colors.textMuted }]}>
              Виконано
            </Text>
          </Animated.View>

          {/* Картка 4: Відсоток */}
          <Animated.View
            key={`card3-${focusKey}`}
            entering={FadeInDown.delay(270).duration(350)}
            style={[
              styles.card,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Ionicons name="trending-up" size={28} color="#8B5CF6" />
            <Text style={[styles.cardValue, { color: colors.text }]}>
              {stats.percentage}%
            </Text>
            <Text style={[styles.cardLabel, { color: colors.textMuted }]}>
              Прогрес
            </Text>
          </Animated.View>
        </View>

        {/* Прогрес-бар виконання */}
        <Animated.View
          key={`bar-${focusKey}`}
          entering={FadeInDown.delay(360).duration(350)}
          style={[
            styles.barCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.cardLabel, { color: colors.textMuted }]}>
            Виконання завдань
          </Text>
          <View style={[styles.barTrack, { backgroundColor: colors.border }]}>
            <Animated.View
              style={[styles.barFill, { backgroundColor: colors.success }, animatedBarStyle]}
            />
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20 },
  centerContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 28, fontWeight: "bold" },
  subtitle: { fontSize: 14, marginTop: 4, marginBottom: 20 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  card: {
    width: "48%",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: "center",
    gap: 6,
  },
  barCard: {
    marginTop: 12,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 10,
  },
  barTrack: { height: 12, borderRadius: 6, overflow: "hidden" },
  barFill: { height: "100%", borderRadius: 6 },
  cardValue: { fontSize: 24, fontWeight: "bold" },
  cardLabel: { fontSize: 13 },
});
