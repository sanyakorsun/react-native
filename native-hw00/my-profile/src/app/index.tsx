import { Text, View, StyleSheet, Button, TouchableOpacity } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>ОК</Text>
        </View>

        <Text style={styles.title}>Олесандр Корсун</Text>
        <Text style={styles.subtitle}>React Native початківець</Text>

        <View style={styles.tags}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>React Native</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>TypeScript</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>UI</Text>
          </View>
        </View>

        <View style={styles.about}>
          <Text style={styles.aboutText}>
            Сам з Вінниці, люблю програмувати і грати у футболі. Вивчаю React
            Native, щоб робити власні мобільні застосунки для iOS і Android.
          </Text>
        </View>

        <View style={styles.buttons}>
          <Button
            title="Стандартна кнопка"
            color="#4f46e5"
            onPress={() => console.log("Натиснуто стандартну кнопку!")}
          />

          <TouchableOpacity
            style={styles.customButton}
            onPress={() => console.log("Привіт від TouchableOpacity!")}
          >
            <Text style={styles.customButtonText}>Зв'язатися</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.outlineButton}
            activeOpacity={0.6}
            onPress={() => console.log("Натиснуто контурну кнопку!")}
          >
            <Text style={styles.outlineButtonText}>Показати привітання</Text>
          </TouchableOpacity>
        </View>

        <Text style={{ marginTop: 16, fontSize: 12, color: "#9ca3af" }}>
          Домашнє завдання №1
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#eef2ff",
    padding: 16,
  },
  card: {
    width: "90%",
    backgroundColor: "#ffffff",
    padding: 24,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#c7d2fe",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#4f46e5",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "bold",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1e1b4b",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#6366f1",
    textAlign: "center",
  },
  tags: {
    flexDirection: "row",
    gap: 8,
  },
  badge: {
    backgroundColor: "#e0e7ff",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    color: "#3730a3",
    fontWeight: "600",
  },
  about: {
    alignSelf: "stretch",
    backgroundColor: "#f5f7ff",
    padding: 14,
    borderRadius: 12,
  },
  aboutText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#374151",
    textAlign: "center",
  },
  buttons: {
    alignSelf: "stretch",
    gap: 12,
    marginTop: 4,
  },
  customButton: {
    backgroundColor: "#10b981",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  customButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  outlineButton: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#10b981",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  outlineButtonText: {
    color: "#059669",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
