import { ObjectType } from "@nestjs/graphql";
import { Field } from "@nestjs/graphql";
import { Int } from "@nestjs/graphql";


@ObjectType()
export class PostNumberAggregateModel {
  @Field(() => Int, { nullable: true })
  id!: number | null;
}

@ObjectType()
export class PostCountAggregateModel {
  @Field(() => Int)
  id!: number;

  @Field(() => Int)
  _all!: number;
}

@ObjectType()
export class PostStatusModel {
  @Field(() => PostNumberAggregateModel)
  _avg!: PostNumberAggregateModel;

  @Field(() => PostCountAggregateModel)
  _count!: PostCountAggregateModel;

  @Field(() => PostNumberAggregateModel)
  _max!: PostNumberAggregateModel;

  @Field(() => PostNumberAggregateModel)
  _min!: PostNumberAggregateModel;

  @Field(() => PostNumberAggregateModel)
  _sum!: PostNumberAggregateModel;
}