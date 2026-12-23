import { useState, type FormEvent } from 'react';
import type { Observation } from '../types';
import { createItem } from '../api';

interface ObservationFormProps {
  onCreated: (observation: Observation) => void;
}

export default function ObservationForm({ onCreated }: ObservationFormProps) {
  const [station, setStation] = useState('');
  const [temperature, setTemperature] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedStation = station.trim();
    const parsedTemperature = Number(temperature);

    if (trimmedStation.length < 1 || trimmedStation.length > 100) {
      setError('Название станции: от 1 до 100 символов');
      return;
    }
    if (temperature.trim() === '' || !Number.isFinite(parsedTemperature) || parsedTemperature < -90 || parsedTemperature > 60) {
      setError('Температура: число от −90 до +60');
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const created = await createItem({ station: trimmedStation, temperature: parsedTemperature });
      onCreated(created);
      setStation('');
      setTemperature('');
    } catch (err: unknown) {
      setError(
        err instanceof TypeError
          ? 'Сетевой сбой: запись не отправлена'
          : err instanceof Error
            ? err.message
            : 'Не удалось сохранить запись',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="observation-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="station">Станция</label>
        <input
          id="station"
          name="station"
          type="text"
          maxLength={100}
          value={station}
          onChange={(event) => setStation(event.target.value)}
          placeholder="Например, Москва-Центр"
          required
        />
      </div>
      <div className="field">
        <label htmlFor="temperature">Температура, °C</label>
        <input
          id="temperature"
          name="temperature"
          type="number"
          step="any"
          min={-90}
          max={60}
          value={temperature}
          onChange={(event) => setTemperature(event.target.value)}
          placeholder="Например, −12.5"
          required
        />
      </div>
      <button type="submit" disabled={submitting}>
        {submitting ? 'Сохранение…' : 'Добавить запись'}
      </button>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
