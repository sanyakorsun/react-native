import { Link } from "expo-router";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "@/colors";

type Place = {
  id: string;
  icon: string;
  name: string;
  description: string;
};

const places: Place[] = [
  {
    id: "1",
    icon: "⛲",
    name: "Фонтан Roshen",
    description:
      "Найбільший у Європі плавучий світломузичний фонтан на Південному Бузі. Увечері тут проходять шоу зі світлом і музикою.",
  },
  {
    id: "2",
    icon: "🗼",
    name: "Водонапірна вежа",
    description:
      "Історична вежа 1912 року, одна з найвпізнаваніших споруд Вінниці. Зараз це символ міста та популярне місце для фото.",
  },
  {
    id: "3",
    icon: "🎓",
    name: "ВНТУ",
    description:
      "Вінницький національний технічний університет — один із провідних технічних вишів міста, де навчаються майбутні інженери та айтішники.",
  },
];

function Header() {
  return (
    <View style={styles.header}>
      <Link href="/" style={styles.backLink}>
        ← На головну
      </Link>
      <Text style={styles.title}>Вінниця</Text>

      <Image
        style={styles.image}
        source={{
          uri: "https://karpatium.com.ua/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBcnNUIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--66986a4b5fbe341ec1ee01327da73914c7d6093d/%D0%B2%D1%96%D0%BD%D0%BD%D0%B8%D1%86%D1%8F.jpg?disposition=attachment",
        }}
      />

      <Text style={styles.description}>
        Вінниця — мальовниче місто на берегах Південного Бугу з населенням
        близько 370 тисяч мешканців. Воно відоме найбільшим у Європі плавучим
        світломузичним фонтаном Roshen, затишною європейською архітектурою та
        водонапірною вежею. Це сучасне, зелене та дуже комфортне для життя місто
        з особливою атмосферою.
      </Text>

      <Text style={styles.sectionTitle}>Визначні місця</Text>
    </View>
  );
}

export default function CityPage() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={places}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={Header}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardIcon}>{item.icon}</Text>
            <View style={styles.cardBody}>
              <Text style={styles.placeName}>{item.name}</Text>
              <Text style={styles.placeDescription}>{item.description}</Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    padding: 20,
    gap: 12,
  },
  header: {
    gap: 14,
    marginBottom: 4,
  },
  backLink: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: colors.text,
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: 220,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.border,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
    textAlign: "justify",
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: colors.primary,
    marginTop: 6,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 5,
    borderLeftColor: colors.accent,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardIcon: {
    fontSize: 32,
  },
  cardBody: {
    flex: 1,
  },
  placeName: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: 4,
  },
  placeDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
  },
});
