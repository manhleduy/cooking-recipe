import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateUserInput } from './dto/user.create.input';
@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.user.findMany();
  }

  findOne(email: string){
    return this.prisma.user.findUnique({
      where: {email},
    });
  }
  findOneWithId(id: number){
    return this.prisma.user.findUnique({
      where: {id},
    });
  }
  create(data: CreateUserInput){
    return this.prisma.user.create({
      data,
    });
  }
}