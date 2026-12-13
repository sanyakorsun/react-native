import { useMemo, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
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
    <View style={[styles.item, isUpdating && styles.updating]}>
      <TouchableOpacity
        onPress={() => onToggle(todo._id)}
        disabled={isUpdating}
      >
        <Ionicons
          name={todo.isCompleted ? "checkmark-circle" : "ellipse-outline"}
          size={26}
          color={todo.isCompleted ? colors.success : colors.textMuted}
        />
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
        <Text
          style={[styles.text, todo.isCompleted && styles.textCompleted]}
          onLongPress={() => setIsEditing(true)}
        >
          {todo.text}
        </Text>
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
    </View>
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
    text: {
      flex: 1,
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
