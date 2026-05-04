import { Module } from "@nestjs/common";
import { UsersResolver } from "../users/user.resolver";
import { UsersService } from "../users/user.service";
import { PostsResolver } from "./post.resolver";
import { PostsService } from "./post.service";

@Module({
    providers: [PostsResolver, PostsService, UsersService]

})
export class PostsModule{}