import { PostModel } from "./models/post.model";
import { Resolver, Query, Mutation, Parent, ResolveField } from "@nestjs/graphql";
import { PostsService } from "./post.service";
import { Args } from "@nestjs/graphql";
import { CreatePostInput } from "./dto/post.create.input";
import { UsersService } from "../users/user.service";
import { UserModel } from "../users/models/user.model";
import { PostFilterInput } from "./dto/post.filter.input";
import { PostStatusModel } from "./models/post.status.model";
@Resolver(()=>PostModel)
export class PostsResolver{
    constructor(
        private readonly postsService: PostsService,
        private readonly userService: UsersService
    ){}

    @Query(()=>[PostModel])
    posts(){
        return this.postsService.findAll();
    }
    @Query(()=> PostStatusModel)
    aggregatePost(){
        
        return this.postsService.aggregatePost();
    }
    
    @Query(()=>[PostModel])
    filteredPosts(@Args('filter', {nullable: true}) filter?: PostFilterInput ){
        return this.postsService.findAll(filter);

    }

    @Query(()=>PostModel)
    post(@Args('id') id: number){
        return this.postsService.findOne(id);
    }

    
    @ResolveField(() => UserModel)
    author(@Parent() post: PostModel){
        return this.userService.findOneWithId(post.authorId);
    }

    

    @Mutation(()=>PostModel)
    createPost(@Args('data') data: CreatePostInput){
        return this.postsService.create(data);
    }
    @Mutation(()=> PostModel)
    deletePost(@Args('id') id: number){
        return this.postsService.delete(id);
    }



}