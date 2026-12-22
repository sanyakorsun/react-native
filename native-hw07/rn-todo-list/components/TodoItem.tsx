import { useEffect, useMemo, useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  Pressable,
  View,
} from "react-native";
import Animated, {
  FadeInDown,
  FadeOutLeft,
  LinearTransition,
  clamp,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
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

const ACTION_WIDTH = 88; // ширина кнопки «Видалити»
const TOGGLE_THRESHOLD = 90; // поріг свайпу вправо (бонус А)

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [isUpdating, setIsUpdating] = useState(false);

  const checkScale = useSharedValue(1);
  const itemOpacity = useSharedValue(todo.isCompleted ? 0.55 : 1);
  const translateX = useSharedValue(0);
  const startX = useSharedValue(0);
  const cardScale = useSharedValue(1);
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
    transform: [{ translateX: translateX.value }, { scale: cardScale.value }],
  }));
  // Зелена дія «Виконано» проявляється при свайпі вправо (бонус А)
  const animatedToggleBgStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [0, 20, TOGGLE_THRESHOLD], [0, 0.6, 1], "clamp"),
  }));

  const handleDeletePress = () => {
    translateX.value = withSpring(0);
    onDelete(todo._id);
  };

  // Свайп: вліво відкриває «Видалити», вправо перемикає виконання (бонус А)
  const panGesture = Gesture.Pan()
    .enabled(!isEditing && !isUpdating)
    .activeOffsetX([-10, 10])
    .failOffsetY([-10, 10])
    .onStart(() => {
      startX.value = translateX.value;
    })
    .onUpdate((event) => {
      const maxRight = startX.value < 0 ? 0 : TOGGLE_THRESHOLD + 30;
      translateX.value = clamp(
        startX.value + event.translationX,
        -ACTION_WIDTH - 20,
        maxRight,
      );
    })
    .onEnd((event) => {
      if (translateX.value > TOGGLE_THRESHOLD) {
        runOnJS(onToggle)(todo._id);
        translateX.value = withSpring(0, { damping: 16, stiffness: 180 });
        return;
      }
      const shouldOpen =
        translateX.value < -ACTION_WIDTH / 2 || event.velocityX < -450;
      translateX.value = withSpring(shouldOpen ? -ACTION_WIDTH : 0, {
        damping: 16,
        stiffness: 180,
      });
    });

  // Подвійний тап — виконано / не виконано
  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .maxDuration(250)
    .onStart(() => {
      cardScale.value = withSequence(
        withSpring(0.96, { damping: 12, stiffness: 300 }),
        withSpring(1, { damping: 10, stiffness: 200 }),
      );
      runOnJS(onToggle)(todo._id);
    });

  // Одинарний тап — закриває відкритий свайп
  const singleTap = Gesture.Tap().onStart(() => {
    if (translateX.value < 0) {
      translateX.value = withSpring(0, { damping: 16, stiffness: 180 });
    }
  });

  // doubleTap має пріоритет над singleTap; тапи конкурують зі свайпом
  const cardGesture = Gesture.Race(
    panGesture,
    Gesture.Exclusive(doubleTap, singleTap),
  );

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
      style={styles.container}
    >
      {/* Задній шар: зелена дія «Виконано» (вправо) */}
      <Animated.View
        pointerEvents="none"
        style={[styles.toggleAction, animatedToggleBgStyle]}
      >
        <Ionicons
          name={todo.isCompleted ? "arrow-undo" : "checkmark-circle"}
          size={22}
          color="#ffffff"
        />
        <Text style={styles.actionLabel}>
          {todo.isCompleted ? "Повернути" : "Виконано"}
        </Text>
      </Animated.View>

      {/* Задній шар: червона кнопка «Видалити» (вліво) */}
      <View style={styles.hiddenAction}>
        <Pressable style={styles.deleteButton} onPress={handleDeletePress}>
          <Ionicons name="trash" size={20} color="#ffffff" />
          <Text style={styles.actionLabel}>Видалити</Text>
        </Pressable>
      </View>

      {/* Передній шар: картка зі жестами */}
      <GestureDetector gesture={cardGesture}>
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
    container: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 10,
    },
    toggleAction: {
      ...StyleSheet.absoluteFill,
      backgroundColor: colors.success,
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      paddingLeft: 18,
    },
    hiddenAction: {
      position: "absolute",
      top: 0,
      bottom: 0,
      right: 0,
      width: ACTION_WIDTH,
    },
    deleteButton: {
      flex: 1,
      backgroundColor: colors.danger,
      alignItems: "center",
      justifyContent: "center",
      gap: 2,
    },
    actionLabel: {
      color: "#ffffff",
      fontSize: 12,
      fontWeight: "600",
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
