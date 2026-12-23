import type { Observation } from '../types';

interface ObservationListProps {
  items: Observation[];
}

export default function ObservationList({ items }: ObservationListProps) {
  if (items.length === 0) {
    return <p className="empty">Записей пока нет — добавьте первое наблюдение.</p>;
  }

  return (
    <ul className="observation-list">
      {items.map((item) => (
        <li key={item.id} className="observation-item">
          <span className="station">{item.station}</span>
          <span className="temperature">{item.temperature} °C</span>
          <time dateTime={item.createdAt}>{new Date(item.createdAt).toLocaleString('ru-RU')}</time>
        </li>
      ))}
    </ul>
  );
}
