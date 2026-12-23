import type { Observation } from './types';

const BASE_URL = '/api/items';

// HTTP-ошибки проверяем через response.ok; сетевой сбой (TypeError) ловится в catch у вызывающего кода
export async function fetchItems(): Promise<Observation[]> {
  const response = await fetch(BASE_URL);
  if (!response.ok) {
    throw new Error(`Не удалось загрузить записи (HTTP ${response.status})`);
  }
  return response.json() as Promise<Observation[]>;
}

export interface CreateObservationInput {
  station: string;
  temperature: number;
}

export async function createItem(input: CreateObservationInput): Promise<Observation> {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!response.ok) {
    throw new Error(`Не удалось сохранить запись (HTTP ${response.status})`);
  }
  return response.json() as Promise<Observation>;
}
