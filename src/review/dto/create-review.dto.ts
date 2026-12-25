import { Type } from "class-transformer";
import { IsDate, IsNumber, IsString, Max, Min } from "class-validator";

export class CreateReviewDto {
  @IsString()
  name: string;

  @IsString()
  title: string;

  @IsString()
  description: string;

  @Max(5)
  @Min(1, { message: "Рейтинг не может быть менее 1" })
  @IsNumber()
  rating: number;

  @Type(() => Date)
  @IsDate()
  createdAt: Date;

  @IsString()
  productId: string;
}
