import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import { Phase, Timer, Durations, upcoming } from './logic';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function setupNotifications() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('work-end', {
      name: 'Кінець роботи',
      importance: Notifications.AndroidImportance.HIGH,
    });
    await Notifications.setNotificationChannelAsync('break-end', {
      name: 'Кінець перерви',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }

  await Notifications.setNotificationCategoryAsync('phase', [
    { identifier: 'next', buttonTitle: 'Почати наступну фазу', options: { opensAppToForeground: true } },
    { identifier: 'stop', buttonTitle: 'Завершити', options: { opensAppToForeground: true } },
  ]);

  await Notifications.requestPermissionsAsync();
}

const titles: Record<Phase, string> = {
  work: 'Час відпочити',
  short: 'Перерва закінчилась',
  long: 'Довга перерва закінчилась',
};

export async function reschedule(timer: Timer, d: Durations) {
  await Notifications.cancelAllScheduledNotificationsAsync();

  for (const item of upcoming(timer, d)) {
    if (item.at <= Date.now()) continue;

    await Notifications.scheduleNotificationAsync({
      content: {
        title: titles[item.phase],
        body: `Цикл ${item.cycle} з 4`,
        categoryIdentifier: 'phase',
        data: { phase: item.phase, cycle: item.cycle },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: item.at,
        channelId: item.phase === 'work' ? 'work-end' : 'break-end',
      },
    });
  }
}
