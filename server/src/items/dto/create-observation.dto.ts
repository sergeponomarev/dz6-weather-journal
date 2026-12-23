import { Transform } from 'class-transformer';
import { IsNumber, IsString, Length, Max, Min } from 'class-validator';

export class CreateObservationDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Станция должна быть строкой' })
  @Length(1, 100, { message: 'Название станции: от 1 до 100 символов' })
  station!: string;

  @IsNumber({ allowNaN: false, allowInfinity: false }, { message: 'Температура должна быть числом' })
  @Min(-90, { message: 'Температура не ниже −90' })
  @Max(60, { message: 'Температура не выше +60' })
  temperature!: number;
}
