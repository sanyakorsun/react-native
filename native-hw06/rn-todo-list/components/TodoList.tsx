import { useMemo } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import type { Doc, Id } from "@/convex/_generated/dataModel";
import type { ThemeColors } from "@/types";
import TodoItem from "./TodoItem";

interface TodoListProps {
  todos: Doc<"todos">[];
  onToggle: (id: Id<"todos">) => Promise<void>;
  onDelete: (id: Id<"todos">) => Promise<void>;
  onEdit: (id: Id<"todos">, text: string) => Promise<void>;
}

export default function TodoList({
  todos,
  onToggle,
  onDelete,
  onEdit,
}: TodoListProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  if (todos.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          Список завдань порожній. Додайте нове завдання!
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={todos}
      keyExtractor={(item) => item._id}
      renderItem={({ item }) => (
        <TodoItem
          todo={item}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      )}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
    />
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    emptyContainer: {
      alignItems: "center",
      paddingVertical: 36,
      paddingHorizontal: 16,
    },
    emptyText: {
      fontSize: 16,
      color: colors.textMuted,
      textAlign: "center",
    },
    listContent: {
      gap: 8,
    },
  });
