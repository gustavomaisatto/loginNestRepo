import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm'
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import * as crypto from 'crypto';
import { updateRoleDto } from './dto/update-role.dto';
@Injectable()
export class UsersService {

  constructor(@InjectRepository(User) private userRepository: Repository<User>) {
  }

  private hashPassword(password) {
    const salt = crypto.randomBytes(16).toString('hex')
    const iterations = 100000
    const keyLength = 64
    const digest = 'sha512'
    const hash = crypto.pbkdf2Sync(password, salt, iterations, keyLength, digest).toString('hex')
    return { salt, hash }
  }

  create(createUserDto: CreateUserDto) {
    const user = new User()
    user.email = createUserDto.email
    user.name = createUserDto.name
    const { salt, hash } = this.hashPassword(createUserDto.password)
    user.password = hash
    user.salt = salt
    return this.userRepository.save(user)
  }

  findAll() {
    return this.userRepository.find();
  }

  findOne(id: number) {
    return this.userRepository.findOneBy({ id: id })
  }
  findByEmail(email: string) {
    return this.userRepository.findOneBy({ email: email })
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return this.userRepository.update(id, updateUserDto);
  }

  remove(id: number) {
    return this.userRepository.delete({ id: id });
  }

  async updateRole(id: number, updateRoleDto: updateRoleDto) {
    const user = await this.userRepository.findOne({ where: { id } })
    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }
    user.role = updateRoleDto.role;
    await this.userRepository.save(user);
    return {
      message: `Papel do usuário atualizado para ${updateRoleDto.role}`,
      id: user.id,
      email: user.email,
      role: user.role,
    };
  }
}
