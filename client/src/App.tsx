import { useEffect, useState } from 'react';
import type { Observation } from './types';
import { fetchItems } from './api';
import ObservationForm from './components/ObservationForm';
import ObservationList from './components/ObservationList';
import SearchBar from './components/SearchBar';

export default function App() {
  const [items, setItems] = useState<Observation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    let cancelled = false;

    fetchItems()
      .then((data) => {
        if (!cancelled) {
          setItems(data);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) {
          return;
        }
        // TypeError — сетевой сбой, остальные ошибки — HTTP/прочие
        setError(
          err instanceof TypeError
            ? 'Сетевой сбой: не удалось связаться с сервером'
            : err instanceof Error
              ? err.message
              : 'Неизвестная ошибка при загрузке',
        );
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Запись добавляется из ответа сервера, без перезагрузки страницы; поиск не сбрасывается
  const handleCreated = (observation: Observation) => {
    setItems((prev) => [...prev, observation]);
    setQuery('');
  };

  // Фильтрация только на клиенте по уже загруженному списку, без запросов к серверу
  const normalizedQuery = query.trim().toLowerCase();
  const filteredItems =
    normalizedQuery === ''
      ? items
      : items.filter((item) => item.station.toLowerCase().includes(normalizedQuery));

  return (
    <main>
      <h1>Журнал метеонаблюдений</h1>
      <ObservationForm onCreated={handleCreated} />
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {loading ? (
        <p className="loading">Загрузка…</p>
      ) : (
        <>
          <SearchBar value={query} onChange={setQuery} shown={filteredItems.length} total={items.length} />
          <ObservationList
            items={filteredItems}
            emptyMessage={
              normalizedQuery !== '' ? `По запросу «${query.trim()}» ничего не найдено.` : undefined
            }
          />
        </>
      )}
    </main>
  );
}
