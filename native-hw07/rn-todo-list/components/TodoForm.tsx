import { useMemo, useState } from "react";
import {
  Keyboard,
  StyleSheet,
  Text,
  Pressable,
  TextInput,
  View,
} from "react-native";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import type { ThemeColors } from "@/types";

interface TodoFormProps {
  onAdd: (text: string) => Promise<void>;
}

export default function TodoForm({ onAdd }: TodoFormProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [text, setText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const buttonScale = useSharedValue(1);
  const iconRotation = useSharedValue(0);

  const animatedButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));
  const animatedIconStyle = useAnimatedStyle(() => {
    const degrees = interpolate(iconRotation.value, [0, 1], [0, 180]);
    return { transform: [{ rotate: `${degrees}deg` }] };
  });

  const handleSubmit = async () => {
    const trimmed = text.trim();
    if (!trimmed || isSubmitting) return;

    // Оберт іконки "+" при додаванні завдання
    iconRotation.value = 0;
    iconRotation.value = withTiming(1, {
      duration: 350,
      easing: Easing.out(Easing.cubic),
    });

    try {
      Keyboard.dismiss(); // Закриває клавіатуру
      setIsSubmitting(true);
      await onAdd(trimmed);
      setText("");
    } finally {
      setIsSubmitting(false);
    }
  };

  const disabled = !text.trim() || isSubmitting;

  return (
    <View style={styles.form}>
      <TextInput
        style={styles.input}
        placeholder="Що потрібно зробити?"
        placeholderTextColor={colors.textMuted}
        value={text}
        onChangeText={setText}
        editable={!isSubmitting}
        maxLength={120}
        returnKeyType="done"
        onSubmitEditing={handleSubmit}
      />
      <Pressable
        onPress={handleSubmit}
        onPressIn={() => {
          buttonScale.value = withSpring(0.92, { damping: 12, stiffness: 260 });
        }}
        onPressOut={() => {
          buttonScale.value = withSpring(1, { damping: 10, stiffness: 180 });
        }}
        disabled={disabled}
      >
        <Animated.View
          style={[styles.button, disabled && styles.buttonDisabled, animatedButtonStyle]}
        >
          <Animated.View style={animatedIconStyle}>
            <Ionicons name="add" size={20} color="#ffffff" />
          </Animated.View>
          <Text style={styles.buttonText}>
            {isSubmitting ? "Додаємо..." : "Додати"}
          </Text>
        </Animated.View>
      </Pressable>
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    form: {
      flexDirection: "row",
      gap: 10,
      marginBottom: 24,
    },
    input: {
      flex: 1,
      minWidth: 0,
      paddingVertical: 12,
      paddingHorizontal: 16,
      fontSize: 16,
      borderWidth: 1.5,
      borderColor: colors.border,
      borderRadius: 10,
      backgroundColor: colors.surface,
      color: colors.text,
    },
    button: {
      flexDirection: "row",
      gap: 6,
      paddingVertical: 12,
      paddingHorizontal: 20,
      backgroundColor: colors.primary,
      borderRadius: 10,
      justifyContent: "center",
      alignItems: "center",
    },
    buttonDisabled: {
      opacity: 0.5,
    },
    buttonText: {
      color: "#ffffff",
      fontWeight: "600",
      fontSize: 15,
    },
  });
