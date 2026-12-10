import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type TopPageDocument = HydratedDocument<TopPageModel>;

export const enum TopLevelCategory {
  Courses,
  Services,
  Books,
  Products,
}

@Schema()
export class TopPageModel {
  @Prop()
  firstLevelCategory: TopLevelCategory;

  @Prop()
  secondLevelCategory: string;

  @Prop({ unique: true })
  alias: string;

  @Prop()
  title: string;

  @Prop()
  category: string;

  @Prop()
  hh?: {
    count: number;
    juniorSalary: number;
    middleSalary: number;
    seniorSalary: number;
  };

  @Prop()
  advantages: {
    title: string;
    description: string;
  }[];

  @Prop()
  seoText: string;

  @Prop()
  tagsTitle: string;

  @Prop()
  tags: string[];
}

export const TopPageSchema = SchemaFactory.createForClass(TopPageModel);
