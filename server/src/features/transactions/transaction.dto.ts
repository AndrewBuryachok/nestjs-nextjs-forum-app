import { IsInt, IsNotEmpty, Min } from 'class-validator';
import { TransactionType } from '../../common/enums';

export class CreateTransactionDto {
  @IsNotEmpty()
  @IsInt()
  @Min(1)
  userId: number;

  @IsNotEmpty()
  @IsInt()
  @Min(1)
  cardId: number;

  @IsNotEmpty()
  @IsInt()
  @Min(1)
  sum: number;
}

export class CreateTransactionWithTypeAndDescriptionDto extends CreateTransactionDto {
  type: TransactionType;
  description: string;
}
