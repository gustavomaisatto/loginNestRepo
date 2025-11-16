import { Body, Injectable } from '@nestjs/common';
import { LoginAuthDto } from './dto/login-auth.dto';
import { JwtService } from '@nestjs/jwt'
import { UsersService } from 'src/users/users.service';
import { User } from 'src/users/entities/user.entity';
import * as crypto from 'crypto'

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService, private readonly jwtService: JwtService) {

  }
  private validatePassword(inputPassword: string, storedHash: string, storedSalt: string) {
    const iterations = 100000;
    const keyLength = 64;
    const digest = 'sha512';
    const hashedInputPassword = crypto.pbkdf2Sync(inputPassword, storedSalt, iterations, keyLength, digest).toString('hex');
    return hashedInputPassword === storedHash;
  }
  async validateUser(loginAuthDto: LoginAuthDto) {
    const { email, password } = loginAuthDto
    const user = await this.usersService.findByEmail(email);
    if (!user) return null;
    const isValid = this.validatePassword(password, user.password, user.salt)
    if (!isValid) return null;
    const { password: _, ...result } = user;
    return result
  }
  login(user: User) {
    const payload = { id: user.id, email: user.email, role: user.role }
    // const user = await this.usersServic

    return {
      access_token: this.jwtService.sign(payload)
    }
  }


}
