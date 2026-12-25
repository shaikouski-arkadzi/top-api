import request from "supertest";
import { Types } from "mongoose";
import { INestApplication } from "@nestjs/common";
import { ReviewService } from "./review.service.js";
import { createTestApp } from "../__test__/helpers/create-test-app.js";
import { CreateReviewDto } from "./dto/create-review.dto.js";
import { REVIEW_NOT_FOUND } from "./review.constants.js";

const productId = new Types.ObjectId().toString();

const testDto: CreateReviewDto = {
  name: "Иван",
  title: "Отличный курс",
  description: "Очень понравился материал",
  rating: 5,
  createdAt: new Date(),
  productId,
};

describe("Review test", () => {
  let app: INestApplication;
  let reviewService: ReviewService;
  let createdId: string;

  beforeAll(async () => {
    app = await createTestApp();

    reviewService = app.get(ReviewService);
  });

  afterAll(async () => {
    await app?.close();
  });

  it("should be defined", () => {
    expect(reviewService).toBeDefined();
  });

  it("/review/create [POST] - success", async () => {
    return request(app.getHttpServer())
      .post("/review/create")
      .send(testDto)
      .expect(201)
      .then((res: request.Response) => {
        const body = res.body;
        createdId = body._id;
        expect(createdId).toBeDefined();
      });
  });

  it("/review/create [POST] - fail", async () => {
    return request(app.getHttpServer())
      .post("/review/create")
      .send({
        ...testDto,
        rating: 0,
      })
      .expect(400)
      .then((res: request.Response) => {
        const body = res.body;
        console.log(body);
      });
  });

  it("/review/byProduct/:productId [GET]", async () => {
    return request(app.getHttpServer())
      .get(`/review/byProduct/${productId}`)
      .expect(200)
      .then((res: request.Response) => {
        const body = res.body;
        expect(body.length).toBe(1);
      });
  });

  it("/review/:id [DELETE] - success", async () => {
    return request(app.getHttpServer()).delete(`/review/${createdId}`).expect(200);
  });

  it("/review/:id [DELETE] - fail", async () => {
    return request(app.getHttpServer())
      .delete(`/review/${new Types.ObjectId().toString()}`)
      .expect(404, {
        statusCode: 404,
        message: REVIEW_NOT_FOUND,
      });
  });
});
