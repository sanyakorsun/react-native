import * as Notifications from 'expo-notifications';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';

import { registerCleanup } from './cleanupTask';
import { catchUp, Durations, initialTimer, nextPhase, Phase, startPhase, Timer } from './logic';
import { reschedule, setupNotifications } from './notifications';
import { load, save } from './storage';

export type Settings = { work: number; short: number; long: number; demo: boolean };

const defaultSettings: Settings = { work: 25, short: 5, long: 15, demo: false };

const toDurations = (s: Settings): Durations =>
  s.demo ? { work: 20, short: 10, long: 15 } : { work: s.work * 60, short: s.short * 60, long: s.long * 60 };

export function usePomodoro() {
  const [timer, setTimer] = useState<Timer>(initialTimer);
  const [settings, setSettings] = useState(defaultSettings);
  const [stats, setStats] = useState<number[]>([]);
  const [now, setNow] = useState(Date.now());
  const [ready, setReady] = useState(false);

  // ref, щоб в інтервалі та обробниках завжди було актуальне значення
  const timerRef = useRef(initialTimer);
  const settingsRef = useRef(defaultSettings);
  const statsRef = useRef<number[]>([]);
  const queue = useRef<Promise<unknown>>(Promise.resolve());

  const update = useCallback((next: Timer) => {
    timerRef.current = next;
    setTimer(next);
    save('timer', next);
  }, []);

  const sync = useCallback(() => {
    const time = Date.now();
    setNow(time);

    const result = catchUp(timerRef.current, toDurations(settingsRef.current), time);
    if (result.timer === timerRef.current) return;

    update(result.timer);
    if (result.done.length) {
      statsRef.current = [...new Set([...statsRef.current, ...result.done])];
      setStats(statsRef.current);
      save('stats', statsRef.current);
    }
  }, [update]);

  // зміна таймера користувачем: сповіщення переплановуються по черзі
  const change = useCallback(
    (next: Timer) => {
      update(next);
      setNow(Date.now());
      const d = toDurations(settingsRef.current);
      queue.current = queue.current.then(() => reschedule(next, d)).catch(console.warn);
    },
    [update],
  );

  useEffect(() => {
    async function init() {
      await setupNotifications().catch(console.warn);
      settingsRef.current = await load('settings', defaultSettings);
      timerRef.current = await load('timer', initialTimer);
      statsRef.current = await load<number[]>('stats', []);
      setSettings(settingsRef.current);
      setTimer(timerRef.current);
      setStats(statsRef.current);
      sync();
      setReady(true);
      registerCleanup().catch(console.warn);
    }
    init();
  }, [sync]);

  useEffect(() => {
    if (!ready) return;
    const interval = setInterval(sync, 500);
    const sub = AppState.addEventListener('change', async (state) => {
      if (state !== 'active') return;
      statsRef.current = await load<number[]>('stats', []);
      setStats(statsRef.current);
      sync();
    });
    return () => {
      clearInterval(interval);
      sub.remove();
    };
  }, [ready, sync]);

  const start = () => {
    const t = timerRef.current;
    const length = t.left ?? toDurations(settingsRef.current)[t.phase] * 1000;
    change({ ...t, endsAt: Date.now() + length, left: null });
  };

  const pause = () => {
    sync();
    const t = timerRef.current;
    if (t.endsAt === null) return;
    change({ ...t, endsAt: null, left: t.endsAt - Date.now() });
  };

  const reset = () => {
    sync();
    change(initialTimer);
  };

  const skip = () => {
    sync();
    const t = timerRef.current;
    const next = nextPhase(t);
    change(
      t.endsAt === null
        ? { ...next, endsAt: null, left: null }
        : startPhase(next.phase, next.cycle, toDurations(settingsRef.current), Date.now()),
    );
  };

  // спрацьовує і тоді, коли застосунок був закритий
  const response = Notifications.useLastNotificationResponse();

  useEffect(() => {
    if (!ready || !response) return;
    const { actionIdentifier, notification } = response;

    if (actionIdentifier === 'stop') {
      reset();
    } else if (actionIdentifier === 'next') {
      sync();
      const next = nextPhase(notification.request.content.data as { phase: Phase; cycle: number });
      change(startPhase(next.phase, next.cycle, toDurations(settingsRef.current), Date.now()));
    }

    Notifications.dismissNotificationAsync(notification.request.identifier);
    Notifications.clearLastNotificationResponse();
  }, [ready, response]);

  const changeSettings = (next: Settings) => {
    settingsRef.current = next;
    setSettings(next);
    save('settings', next);
    change(initialTimer);
  };

  const duration = toDurations(settings)[timer.phase] * 1000;
  const left = timer.endsAt !== null ? Math.max(0, timer.endsAt - now) : (timer.left ?? duration);

  const today = new Date(now).setHours(0, 0, 0, 0);
  const weekAgo = new Date(today);
  weekAgo.setDate(weekAgo.getDate() - 6);

  return {
    ready,
    timer,
    settings,
    left,
    progress: Math.min(1, Math.max(0, 1 - left / duration)),
    running: timer.endsAt !== null,
    todayCount: stats.filter((t) => t >= today).length,
    weekCount: stats.filter((t) => t >= weekAgo.getTime()).length,
    start,
    pause,
    reset,
    skip,
    changeSettings,
  };
}
