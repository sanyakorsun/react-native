import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../Button';
import { usePomodoro } from '../usePomodoro';

const names = { work: 'Робота', short: 'Перерва', long: 'Довга перерва' };

function format(ms: number) {
  const total = Math.ceil(ms / 1000);
  const min = Math.floor(total / 60);
  const sec = total % 60;
  return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

export function TimerScreen({ pomodoro }: { pomodoro: ReturnType<typeof usePomodoro> }) {
  const { timer, left, progress, running, todayCount, weekCount } = pomodoro;
  const color = timer.phase === 'work' ? '#c0392b' : '#27874f';

  return (
    <View style={styles.container}>
      <Text style={[styles.phase, { color }]}>{names[timer.phase]}</Text>
      <Text>Цикл {timer.cycle} з 4</Text>
      <Text style={styles.time}>{format(left)}</Text>

      <View style={styles.bar}>
        <View style={{ height: '100%', width: `${progress * 100}%`, backgroundColor: color }} />
      </View>

      <Button main title={running ? 'Пауза' : 'Старт'} onPress={running ? pomodoro.pause : pomodoro.start} />
      <View style={styles.row}>
        <Button title="Скинути" onPress={pomodoro.reset} />
        <Button title="Пропустити фазу" onPress={pomodoro.skip} />
      </View>

      <Text style={styles.stats}>
        Сьогодні циклів: {todayCount}
        {'\n'}За 7 днів: {weekCount}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12, padding: 24 },
  phase: { fontSize: 24, fontWeight: '600' },
  time: { fontSize: 80, fontVariant: ['tabular-nums'] },
  bar: { width: '100%', height: 10, backgroundColor: '#e5e5e5', borderRadius: 5, overflow: 'hidden', marginBottom: 16 },
  row: { flexDirection: 'row', gap: 12 },
  stats: { marginTop: 24, textAlign: 'center', lineHeight: 22 },
});
