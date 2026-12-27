export type Phase = 'work' | 'short' | 'long';
export type Durations = Record<Phase, number>; // у секундах

export type Timer = {
  phase: Phase;
  cycle: number;
  endsAt: number | null; // null = не запущений
  left: number | null; // залишок після паузи, мс
};

export const initialTimer: Timer = { phase: 'work', cycle: 1, endsAt: null, left: null };

export function nextPhase({ phase, cycle }: Pick<Timer, 'phase' | 'cycle'>) {
  if (phase === 'work') {
    return { phase: (cycle === 4 ? 'long' : 'short') as Phase, cycle };
  }
  return { phase: 'work' as Phase, cycle: phase === 'long' ? 1 : cycle + 1 };
}

export function startPhase(phase: Phase, cycle: number, d: Durations, from: number): Timer {
  return { phase, cycle, endsAt: from + d[phase] * 1000, left: null };
}

// Проходимо всі фази, які встигли закінчитись. Після довгої перерви зупиняємось.
export function catchUp(timer: Timer, d: Durations, now: number) {
  let current = timer;
  const done: number[] = []; // коли завершились робочі фази

  while (current.endsAt !== null && current.endsAt <= now) {
    if (current.phase === 'work') done.push(current.endsAt);

    current =
      current.phase === 'long'
        ? initialTimer
        : startPhase(nextPhase(current).phase, nextPhase(current).cycle, d, current.endsAt);
  }

  return { timer: current, done };
}

// Всі майбутні завершення фаз до кінця довгої перерви
export function upcoming(timer: Timer, d: Durations) {
  const list: { at: number; phase: Phase; cycle: number }[] = [];
  let current = timer;

  while (current.endsAt !== null) {
    list.push({ at: current.endsAt, phase: current.phase, cycle: current.cycle });
    if (current.phase === 'long') break;
    const next = nextPhase(current);
    current = startPhase(next.phase, next.cycle, d, current.endsAt);
  }

  return list;
}
