import {
  CreatePlaceWithCardAndUserDto,
  CreatePlaceWithCardDto,
} from '../places/place.dto';

export class CreateShopDto extends CreatePlaceWithCardDto {}

export class CreateShopWithUserDto extends CreatePlaceWithCardAndUserDto {}
