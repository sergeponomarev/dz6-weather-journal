import { useEffect, useState } from 'react';
import type { Observation } from './types';
import { fetchItems } from './api';
import ObservationForm from './components/ObservationForm';
import ObservationList from './components/ObservationList';

export default function App() {
  const [items, setItems] = useState<Observation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  // Запись добавляется из ответа сервера, без перезагрузки страницы
  const handleCreated = (observation: Observation) => {
    setItems((prev) => [...prev, observation]);
  };

  return (
    <main>
      <h1>Журнал метеонаблюдений</h1>
      <ObservationForm onCreated={handleCreated} />
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {loading ? <p className="loading">Загрузка…</p> : <ObservationList items={items} />}
    </main>
  );
}
