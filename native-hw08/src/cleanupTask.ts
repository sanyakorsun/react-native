import * as BackgroundTask from 'expo-background-task';
import * as TaskManager from 'expo-task-manager';

import { load, save } from './storage';

const TASK = 'cleanup-stats';
const MONTH = 30 * 24 * 60 * 60 * 1000;

// defineTask має викликатись поза компонентами
TaskManager.defineTask(TASK, async () => {
  try {
    const stats = await load<number[]>('stats', []);
    await save('stats', stats.filter((t) => t > Date.now() - MONTH));
    return BackgroundTask.BackgroundTaskResult.Success;
  } catch {
    return BackgroundTask.BackgroundTaskResult.Failed;
  }
});

export function registerCleanup() {
  // інтервал у хвилинах, раз на добу
  return BackgroundTask.registerTaskAsync(TASK, { minimumInterval: 60 * 24 });
}
