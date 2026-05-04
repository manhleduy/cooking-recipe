import { InputType, Field } from "@nestjs/graphql";
@InputType()
export class PostFilterInput {
  @Field({ nullable: true })
  search?: string;

  @Field({ nullable: true })
  sortBy?: string;

  @Field({ nullable: true })
  sortOrder?: 'asc' | 'desc';
}