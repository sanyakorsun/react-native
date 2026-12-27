import { Pressable, StyleSheet, Text } from 'react-native';

type Props = { title: string; onPress: () => void; main?: boolean };

export function Button({ title, onPress, main }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, main && styles.main, pressed && styles.pressed]}
    >
      <Text style={[styles.text, main && styles.mainText]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { paddingVertical: 12, paddingHorizontal: 18, borderRadius: 8, borderWidth: 1, borderColor: '#bbb', alignItems: 'center' },
  main: { backgroundColor: '#c0392b', borderColor: '#c0392b' },
  pressed: { opacity: 0.6 },
  text: { fontSize: 16, color: '#222' },
  mainText: { color: '#fff' },
});
