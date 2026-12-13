import { Body, Controller, Delete, Get, Param, Post } from "@nestjs/common";
import { CreateReviewDto } from "./dto/create-review.dto.js";
import { ReviewService } from "./review.service.js";

@Controller("review")
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  @Post("create")
  async create(@Body() dto: CreateReviewDto) {
    this.reviewService.create(dto);
  }

  @Delete(":id")
  async delete(@Param("id") id: string) {}

  @Get("byProduct/:productId")
  async getByProduct(@Param("id") productId: string) {}
}
