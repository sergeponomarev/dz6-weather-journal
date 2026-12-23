// Контракт записи метеонаблюдения (не менять)
export interface Observation {
  id: string; // uuid, генерирует сервер
  station: string; // 1–100 символов, trim
  temperature: number; // −90…+60
  createdAt: string; // ISO, генерирует сервер
}
