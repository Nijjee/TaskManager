export const PRIORITIES = {
  low: { label: 'Низкий', order: 0 },
  medium: { label: 'Средний', order: 1 },
  high: { label: 'Высокий', order: 2 },
};

export function priorityOrder(p) {
  return PRIORITIES[p]?.order ?? -1;
}
