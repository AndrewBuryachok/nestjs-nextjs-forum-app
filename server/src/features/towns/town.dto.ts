import { IsInt, IsNotEmpty, Max, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { CreatePlaceDto, CreatePlaceWithUserDto } from '../places/place.dto';
import {
  PLACE_X_MAX,
  PLACE_X_MIN,
  PLACE_Y_MAX,
  PLACE_Y_MIN,
} from '../../common/constants';

export class TownIdDto {
  @IsNotEmpty()
  @IsInt()
  @Min(1)
  @Type(() => Number)
  townId: number;
}

export class CreateTownDto extends CreatePlaceDto {}

export class CreateTownWithUserDto extends CreatePlaceWithUserDto {}

export class EditTownDto extends CreatePlaceDto {}

export class UpdateTownChunkDto {
  @IsNotEmpty()
  @IsInt()
  @Min(PLACE_X_MIN)
  @Max(PLACE_X_MAX)
  x: number;

  @IsNotEmpty()
  @IsInt()
  @Min(PLACE_Y_MIN)
  @Max(PLACE_Y_MAX)
  y: number;
}
