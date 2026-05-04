import { Field, InputType, Int } from "@nestjs/graphql";
import { IsInt, IsString, MinLength } from "class-validator";

@InputType()
export class CreatePostInput{
    @Field()
    @IsString()
    @MinLength(2)
    title!: string;

    @Field()
    @IsString()
    @MinLength(5)
    content!: string;

    @Field(()=>Int)
    @IsInt()
    authorId!: number;
}