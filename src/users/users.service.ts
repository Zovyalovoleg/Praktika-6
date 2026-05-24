import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  private users = [];

  findAll() {
    return this.users;
  }

  findOne(id: number) {
    return this.users.find(u => u.id === id);
  }

  create(dto: CreateUserDto) {
    const user = {
      id: Date.now(),
      ...dto,
    };
    this.users.push(user);
    return user;
  }

  update(id: number, dto: CreateUserDto) {
    const index = this.users.findIndex(u => u.id === id);
    if (index !== -1) {
      this.users[index] = { id, ...dto };
      return this.users[index];
    }
    return null;
  }

  remove(id: number) {
    const index = this.users.findIndex(u => u.id === id);
    if (index !== -1) {
      const removed = this.users.splice(index, 1);
      return removed[0];
    }
    return null;
  }
}