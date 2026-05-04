import { Module } from '@nestjs/common';
import { UsersResolver } from './user.resolver';
import { UsersService } from './user.service';
import { PostsService } from '../posts/post.service';

@Module({
  providers: [UsersResolver, UsersService, PostsService],
})
export class UsersModule {}