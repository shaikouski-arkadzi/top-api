import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { ReviewController } from "./review.controller.js";
import { ReviewModel, ReviewSchema } from "./review.model.js";

@Module({
  controllers: [ReviewController],
  imports: [MongooseModule.forFeature([{ name: ReviewModel.name, schema: ReviewSchema }])],
})
export class ReviewModule {}
