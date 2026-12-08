import { Link } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ImagesPage() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        <Text style={styles.title}>Мої Картинки</Text>
        <View style={styles.nav}>
          <Link style={styles.link} href={"/images"}>
            Мої картинки
          </Link>
          <Link style={styles.link} href={"/"}>
            Домашня сторінка
          </Link>
          <Link style={styles.link} href={"/city"}>
            Моє місто
          </Link>
        </View>
        <View style={styles.images}>
          <Image
            resizeMode="cover"
            style={styles.image}
            source={require("@/assets/images/icon.png")}
          />
          <Image
            resizeMode="cover"
            style={styles.image}
            source={{
              uri: "https://mamp.one/wp-content/uploads/2024/09/image-resources2.jpg",
            }}
          />
          <Image
            resizeMode="cover"
            style={styles.image}
            source={{
              uri: "https://upload.wikimedia.org/wikipedia/uk/4/46/Grand_Theft_Auto_VI.png?utm_source=uk.wikipedia.org&utm_campaign=index&utm_content=original",
            }}
          />
          <Image
            resizeMode="cover"
            style={styles.image}
            source={{
              uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIgbiRO820JhdA0nhE1F1B1bTYaqS3xgXPhya4H9sYAqSBIrx9oobjRTZb&s=10",
            }}
          />
          <Image
            resizeMode="cover"
            style={styles.image}
            source={{
              uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYo3M52QATAheDL7-dEdpzAkZ014sf1ezbBDqgCiIviQ&s=10",
            }}
          />
          <Image
            resizeMode="cover"
            style={styles.image}
            source={{
              uri: "https://www.5.ua/media/pictures/original/318446.jpg?t=1756791685",
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    textAlign: "center",
    fontSize: 24,
    color: "blue",
  },
  images: {
    padding: 8,
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
  },

  image: {
    backgroundColor: "red",
    width: 100,
    height: 65,
    borderRadius: 10,
    borderBottomColor: "yellow",
    borderTopColor: "blue",
  },
  link: {
    padding: 10,
    color: "red",
    fontSize: 14,
  },
  nav: {
    flexDirection: "row",
    paddingVertical: 16,
    borderBottomWidth: 4,
  },
});
