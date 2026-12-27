import Constants from 'expo-constants';
import * as BackgroundTask from 'expo-background-task';
import * as Notifications from 'expo-notifications';
import { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

import { Button } from '../Button';
import { usePomodoro } from '../usePomodoro';

const fields = [
  { key: 'work', label: 'Робота' },
  { key: 'short', label: 'Перерва' },
  { key: 'long', label: 'Довга перерва' },
] as const;

export function SettingsScreen({ pomodoro }: { pomodoro: ReturnType<typeof usePomodoro> }) {
  const { settings, changeSettings } = pomodoro;
  const [token, setToken] = useState('');

  const getToken = async () => {
    try {
      // projectId з'являється після eas init
      const projectId = Constants.expoConfig?.extra?.eas?.projectId;
      const result = await Notifications.getExpoPushTokenAsync({ projectId });
      setToken(result.data);
    } catch (e) {
      setToken(`Не вдалося отримати токен: ${(e as Error).message}`);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text>Зміна налаштувань скидає таймер.</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Демо-режим (20 / 10 / 15 с)</Text>
        <Switch value={settings.demo} onValueChange={(demo) => changeSettings({ ...settings, demo })} />
      </View>

      {fields.map(({ key, label }) => (
        <View key={key} style={styles.row}>
          <Text style={styles.label}>{label}, хв</Text>
          <Button title="−" onPress={() => changeSettings({ ...settings, [key]: Math.max(1, settings[key] - 1) })} />
          <Text style={styles.value}>{settings[key]}</Text>
          <Button title="+" onPress={() => changeSettings({ ...settings, [key]: settings[key] + 1 })} />
        </View>
      ))}

      <Button title="Отримати push-токен" onPress={getToken} />
      {token !== '' && <Text selectable>{token}</Text>}

      {__DEV__ && (
        <Button title="Запустити очищення статистики" onPress={() => BackgroundTask.triggerTaskWorkerForTestingAsync()} />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, gap: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  label: { flex: 1, fontSize: 16 },
  value: { width: 32, textAlign: 'center', fontSize: 18 },
});
