import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { Observation } from './observation';
import type { CreateObservationDto } from './dto/create-observation.dto';

@Injectable()
export class ItemsService {
  // Хранилище — массив в памяти сервиса
  private readonly items: Observation[] = [];

  findAll(): Observation[] {
    return this.items;
  }

  create(dto: CreateObservationDto): Observation {
    const observation: Observation = {
      id: randomUUID(),
      station: dto.station,
      temperature: dto.temperature,
      createdAt: new Date().toISOString(),
    };
    // Новые записи — в начале списка
    this.items.unshift(observation);
    return observation;
  }
}
