import { useEffect, useMemo, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import Reanimated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import type { ThemeColors } from "@/types";

interface HeaderProps {
  totalCount: number;
  completedCount: number;
}

export default function Header({ totalCount, completedCount }: HeaderProps) {
  const { colors, isDarkMode, toggleTheme } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  // Animated.Value обов'язково в useRef, інакше скидається на кожному рендері
  const headerOpacity = useRef(new Animated.Value(0)).current;
  const headerTranslateY = useRef(new Animated.Value(14)).current;
  const counterScale = useRef(new Animated.Value(1)).current;
  const isFirstRender = useRef(true);

  // Подвійний тап по заголовку перемикає тему
  const iconScale = useSharedValue(1);
  const animatedIconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: iconScale.value }],
  }));

  const handleToggleTheme = () => {
    toggleTheme();
  };

  const doubleTapTheme = Gesture.Tap()
    .numberOfTaps(2)
    .maxDuration(250)
    .onStart(() => {
      iconScale.value = withSequence(
        withSpring(1.3, { damping: 8, stiffness: 280 }),
        withSpring(1, { damping: 12, stiffness: 200 }),
      );
      runOnJS(handleToggleTheme)();
    });

  // Fade-in + Slide-up заголовка при монтуванні
  useEffect(() => {
    Animated.parallel([
      Animated.timing(headerOpacity, {
        toValue: 1,
        duration: 380,
        useNativeDriver: true,
      }),
      Animated.timing(headerTranslateY, {
        toValue: 0,
        duration: 380,
        useNativeDriver: true,
      }),
    ]).start();
  }, [headerOpacity, headerTranslateY]);

  // Імпульс лічильника при зміні кількості завдань
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    Animated.sequence([
      Animated.spring(counterScale, {
        toValue: 1.15,
        speed: 40,
        bounciness: 0,
        useNativeDriver: true,
      }),
      Animated.spring(counterScale, {
        toValue: 1,
        bounciness: 10,
        useNativeDriver: true,
      }),
    ]).start();
  }, [completedCount, totalCount, counterScale]);

  return (
    <Animated.View
      style={[
        styles.header,
        { opacity: headerOpacity, transform: [{ translateY: headerTranslateY }] },
      ]}
    >
      <GestureDetector gesture={doubleTapTheme}>
        <Reanimated.View style={[styles.titleGroup, animatedIconStyle]}>
          <Text style={styles.icon}>{isDarkMode ? "🌙" : "📝"}</Text>
          <Text style={styles.title}>Мій Список Завдань</Text>
        </Reanimated.View>
      </GestureDetector>
      <Animated.Text
        style={[styles.subtitle, { transform: [{ scale: counterScale }] }]}
      >
        {totalCount > 0
          ? `Виконано ${completedCount} з ${totalCount} завдань`
          : "Додайте своє перше завдання"}
      </Animated.Text>
    </Animated.View>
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
