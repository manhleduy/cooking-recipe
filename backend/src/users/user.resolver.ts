import { Args, Query, Resolver, Mutation, ResolveField, Parent } from '@nestjs/graphql';
import { UsersService } from './user.service';
import { UserModel } from './models/user.model';
import { CreateUserInput } from './dto/user.create.input';
import { PostModel } from '../posts/models/post.model';
import { PostsService } from '../posts/post.service';
@Resolver(() => UserModel)
export class UsersResolver {
  constructor(
    private readonly usersService: UsersService,
    private readonly postsService: PostsService
  ){}

  @Query(() => [UserModel], { name: 'users' })
  users() {
    return this.usersService.findAll();
  }
  
  
  @Query(()=>UserModel, {name: 'user'})
  user(@Args('email') data: string){
    return this.usersService.findOne(data);
  }

  @Query(()=>UserModel, {name: 'userById'})
  userbyId(@Args('id') id: number){
    return this.usersService.findOneWithId(id);
  }

  @ResolveField(()=> [PostModel])
  posts(@Parent() user: UserModel){
    return this.postsService.findByAuthorId(user.id);
  }
  
  @Mutation(()=>UserModel)
  createUser(@Args('data') data: CreateUserInput){
    return this.usersService.create(data);
  }
}