import { ObjectType } from "@nestjs/graphql";
import { Field } from "@nestjs/graphql";
import { Int } from "@nestjs/graphql";

@ObjectType()
export class PostModel{
    @Field(()=>Int)
    id!: number;

    @Field()
    title!: string;

    @Field()
    content!: string;

    @Field()
    authorId!: number;
}