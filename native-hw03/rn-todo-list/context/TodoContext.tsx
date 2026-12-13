import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Alert } from "react-native";
import type { Todo } from "@/types";
import * as api from "@/services/api";

interface TodoContextType {
  todos: Todo[];
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  fetchTodos: (isRefresh?: boolean) => Promise<void>;
  addTodo: (text: string) => Promise<void>;
  toggleTodo: (id: string, completed: boolean) => Promise<void>;
  editTodo: (id: string, text: string) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  clearCompleted: () => Promise<void>;
  clearAll: () => Promise<void>;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);
      const data = await api.getTodos();
      setTodos(data);
    } catch (err) {
      setError(
        "Не вдалося з'єднатися з сервером. Переконайтеся, що json-server запущено (порт 3000).",
      );
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addTodo = async (text: string) => {
    try {
      const newTodo = await api.addTodo(text);
      setTodos((prev) => [...prev, newTodo]);
    } catch (err) {
      Alert.alert("Помилка", "Не вдалося створити завдання.");
      console.error(err);
    }
  };

  const toggleTodo = async (id: string, completed: boolean) => {
    try {
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed } : t)),
      );
      await api.toggleTodo(id, completed);
    } catch (err) {
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed: !completed } : t)),
      );
      Alert.alert("Помилка", "Не вдалося оновити статус завдання.");
      console.error(err);
    }
  };

  const editTodo = async (id: string, text: string) => {
    try {
      setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)));
      await api.updateTodoText(id, text);
    } catch (err) {
      fetchTodos();
      Alert.alert("Помилка", "Не вдалося оновити текст завдання.");
      console.error(err);
    }
  };

  const deleteTodo = async (id: string) => {
    try {
      setTodos((prev) => prev.filter((t) => t.id !== id));
      await api.deleteTodo(id);
    } catch (err) {
      fetchTodos();
      Alert.alert("Помилка", "Не вдалося видалити завдання.");
      console.error(err);
    }
  };

  const clearCompleted = async () => {
    const completedIds = todos.filter((t) => t.completed).map((t) => t.id);
    try {
      setTodos((prev) => prev.filter((t) => !t.completed));
      await Promise.all(completedIds.map((id) => api.deleteTodo(id)));
    } catch (err) {
      fetchTodos();
      Alert.alert("Помилка", "Не вдалося очистити виконані завдання.");
      console.error(err);
    }
  };

  const clearAll = async () => {
    const allIds = todos.map((t) => t.id);
    try {
      setTodos([]);
      await Promise.all(allIds.map((id) => api.deleteTodo(id)));
    } catch (err) {
      fetchTodos();
      Alert.alert("Помилка", "Не вдалося видалити всі завдання.");
      console.error(err);
    }
  };

  return (
    <TodoContext.Provider
      value={{
        todos,
        loading,
        refreshing,
        error,
        fetchTodos,
        addTodo,
        toggleTodo,
        editTodo,
        deleteTodo,
        clearCompleted,
        clearAll,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos(): TodoContextType {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodos must be used within a TodoProvider");
  }
  return context;
}
