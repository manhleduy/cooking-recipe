import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CreatePostInput } from "./dto/post.create.input";
import { Parent } from "@nestjs/graphql";
import { PostFilterInput } from "./dto/post.filter.input";

@Injectable()
export class PostsService{
    constructor(private readonly prisma: PrismaService){}

    findAll(filter?: PostFilterInput){
        const allowedSortFields = ['id', 'authorId'];
        const {search, sortBy, sortOrder} = filter || {};

        return this.prisma.post.findMany({
          where: search
            ? {
              title: {
                contains: search,
                mode: 'insensitive',
            },
          }
          : undefined,
          orderBy: sortBy && allowedSortFields.includes(sortBy)
            ? {
                [sortBy]: sortOrder || 'asc',
              }
            : {id: 'asc'},
        });
    }
    findAllWithCursor(cursor?: number){
      return this.prisma.post.findMany({
        take: 19,
        skip: cursor ? 1 : 0,
        cursor: cursor
          ? {
              id: cursor,
          }
          : undefined,
        orderBy: {
          id: 'asc',
        },
      })
    }

    aggregatePost() {
      return this.prisma.post.aggregate({
        _count: {
          id: true,
          _all: true,
        },
        _min: {
          id: true,
        },
        _max: {
          id: true,
        },
        _avg: {
          id: true,
        },
        _sum: {
          id: true,
        },
      });
    }

    findOne(id: number){
        return this.prisma.post.findUnique({
          where: {id},
    });
    }
    findByAuthorId(authorId: number){
      return this.prisma.post.findMany({
        where: {authorId}
      })
    }
    

    create(data: CreatePostInput){
    
        return this.prisma.post.create({
          data:{
            title: data.title,
            content: data.content,
            author: {
              connect: {id: data.authorId},
            },
          }
        });
    }
    delete(id:number){
      return this.prisma.post.delete({
        where: {id},
      })
    }
    
}