import * as request from "supertest";
import { ReviewService } from "./review.service.js";
import { INestApplication } from "@nestjs/common";
import { createTestApp } from "../__test__/helpers/create-test-app.js";

describe("Review test", () => {
  let app: INestApplication;
  let reviewService: ReviewService;

  beforeEach(async () => {
    app = await createTestApp();

    reviewService = app.get(ReviewService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });
});
