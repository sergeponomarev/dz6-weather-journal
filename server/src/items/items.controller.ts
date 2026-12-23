import { Body, Controller, Get, Post } from '@nestjs/common';
import { ItemsService } from './items.service';
import type { Observation } from './observation';
import { CreateObservationDto } from './dto/create-observation.dto';

@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Get()
  findAll(): Observation[] {
    return this.itemsService.findAll();
  }

  // POST возвращает 201 по умолчанию; невалидное тело отсекает ValidationPipe (400)
  @Post()
  create(@Body() dto: CreateObservationDto): Observation {
    return this.itemsService.create(dto);
  }
}
