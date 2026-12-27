import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { Button } from './src/Button';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { TimerScreen } from './src/screens/TimerScreen';
import { usePomodoro } from './src/usePomodoro';

export default function App() {
  const pomodoro = usePomodoro();
  const [screen, setScreen] = useState<'timer' | 'settings'>('timer');

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {!pomodoro.ready ? (
          <ActivityIndicator style={styles.container} />
        ) : screen === 'timer' ? (
          <TimerScreen pomodoro={pomodoro} />
        ) : (
          <SettingsScreen pomodoro={pomodoro} />
        )}

        <View style={styles.tabs}>
          <Button main={screen === 'timer'} title="Таймер" onPress={() => setScreen('timer')} />
          <Button main={screen === 'settings'} title="Налаштування" onPress={() => setScreen('settings')} />
        </View>
        <StatusBar style="dark" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  tabs: { flexDirection: 'row', justifyContent: 'center', gap: 12, padding: 12 },
});
