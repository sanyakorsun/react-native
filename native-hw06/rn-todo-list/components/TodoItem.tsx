import { useEffect, useMemo, useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import Animated, {
  FadeInDown,
  FadeOutLeft,
  LinearTransition,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import type { Doc, Id } from "@/convex/_generated/dataModel";
import type { ThemeColors } from "@/types";

interface TodoItemProps {
  todo: Doc<"todos">;
  onToggle: (id: Id<"todos">) => Promise<void>;
  onDelete: (id: Id<"todos">) => Promise<void>;
  onEdit: (id: Id<"todos">, text: string) => Promise<void>;
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [isUpdating, setIsUpdating] = useState(false);

  const { width: screenWidth } = useWindowDimensions();
  const checkScale = useSharedValue(1);
  const itemOpacity = useSharedValue(todo.isCompleted ? 0.55 : 1);
  const translateX = useSharedValue(0);
  const isFirstRender = useRef(true);

  // Відскік чекбокса та плавна прозорість при зміні isCompleted
  useEffect(() => {
    itemOpacity.value = withTiming(todo.isCompleted ? 0.55 : 1, { duration: 220 });
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    checkScale.value = withSequence(
      withSpring(1.25, { damping: 10, stiffness: 300 }),
      withSpring(1, { damping: 12, stiffness: 200 }),
    );
  }, [todo.isCompleted, checkScale, itemOpacity]);

  const animatedCheckStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
  }));
  const animatedCardOpacityStyle = useAnimatedStyle(() => ({
    opacity: itemOpacity.value,
  }));
  const animatedSwipeStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));
  const animatedDeleteBgStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [-100, -20, 0], [1, 0.4, 0], "clamp"),
  }));

  const handleSwipeDelete = () => {
    onDelete(todo._id);
  };

  // Свайп вліво для видалення (бонус, варіант А)
  const swipeGesture = Gesture.Pan()
    .enabled(!isEditing && !isUpdating)
    .activeOffsetX([-12, 12])
    .failOffsetY([-12, 12])
    .onUpdate((event) => {
      translateX.value = Math.min(0, event.translationX);
    })
    .onEnd((event) => {
      if (event.translationX < -100) {
        translateX.value = withTiming(-screenWidth, { duration: 200 }, (finished) => {
          if (finished) scheduleOnRN(handleSwipeDelete);
        });
      } else {
        translateX.value = withSpring(0);
      }
    });

  const handleSave = async () => {
    const trimmed = editText.trim();
    if (!trimmed) {
      setEditText(todo.text);
      setIsEditing(false);
      return;
    }
    if (trimmed !== todo.text) {
      try {
        setIsUpdating(true);
        await onEdit(todo._id, trimmed);
      } finally {
        setIsUpdating(false);
        setIsEditing(false);
      }
    } else {
      setIsEditing(false);
    }
  };

  return (
    <Animated.View
      entering={FadeInDown.duration(300)}
      exiting={FadeOutLeft.duration(200)}
      layout={LinearTransition.springify()}
    >
      <Animated.View style={[styles.deleteBg, animatedDeleteBgStyle]}>
        <Ionicons name="trash" size={22} color="#ffffff" />
      </Animated.View>
      <GestureDetector gesture={swipeGesture}>
        <Animated.View
          style={[styles.item, isUpdating && styles.updating, animatedSwipeStyle]}
        >
      <TouchableOpacity
        onPress={() => onToggle(todo._id)}
        disabled={isUpdating}
      >
        <Animated.View style={animatedCheckStyle}>
          <Ionicons
            name={todo.isCompleted ? "checkmark-circle" : "ellipse-outline"}
            size={26}
            color={todo.isCompleted ? colors.success : colors.textMuted}
          />
        </Animated.View>
      </TouchableOpacity>

      {isEditing ? (
        <TextInput
          style={styles.editInput}
          value={editText}
          onChangeText={setEditText}
          onBlur={handleSave}
          onSubmitEditing={handleSave}
          returnKeyType="done"
          autoFocus
          maxLength={120}
        />
      ) : (
        <Animated.View style={[styles.textWrap, animatedCardOpacityStyle]}>
          <Text
            style={[styles.text, todo.isCompleted && styles.textCompleted]}
            onLongPress={() => setIsEditing(true)}
          >
            {todo.text}
          </Text>
        </Animated.View>
      )}

      <View style={styles.actions}>
        {!isEditing && (
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => setIsEditing(true)}
            disabled={isUpdating}
          >
            <Ionicons name="create-outline" size={20} color={colors.primary} />
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => onDelete(todo._id)}
          disabled={isUpdating}
        >
          <Ionicons name="trash-outline" size={20} color={colors.danger} />
        </TouchableOpacity>
      </View>
        </Animated.View>
      </GestureDetector>
    </Animated.View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    item: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 12,
      paddingHorizontal: 14,
      backgroundColor: colors.surface,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: colors.border,
      gap: 12,
    },
    updating: {
      opacity: 0.6,
    },
    deleteBg: {
      ...StyleSheet.absoluteFill,
      backgroundColor: colors.danger,
      borderRadius: 10,
      justifyContent: "center",
      alignItems: "flex-end",
      paddingRight: 20,
    },
    textWrap: {
      flex: 1,
    },
    text: {
      fontSize: 16,
      color: colors.text,
    },
    textCompleted: {
      color: colors.textMuted,
      textDecorationLine: "line-through",
    },
    editInput: {
      flex: 1,
      paddingVertical: 6,
      paddingHorizontal: 10,
      fontSize: 16,
      borderWidth: 1.5,
      borderColor: colors.primary,
      borderRadius: 6,
      backgroundColor: colors.bg,
      color: colors.text,
    },
    actions: {
      flexDirection: "row",
      gap: 6,
    },
    actionBtn: {
      padding: 6,
      borderRadius: 6,
    },
  });
