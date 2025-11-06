import { Body, Injectable } from '@nestjs/common';
import { LoginAuthDto } from './dto/login-auth.dto';
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcrypt'
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService, private readonly jwtService: JwtService) {

  }
  async validateUser(loginAuthDto: LoginAuthDto) {
    const { email, password } = loginAuthDto
    const user = await this.usersService.findByEmail(email);
    if (!user) return null;
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return null;
    const { password: _, ...result } = user;
    return result
  }
  login(@Body() loginAuthDto: LoginAuthDto) {
    const payload = { email: loginAuthDto.email }
    // const user = await this.usersServic

    return {
      access_token: this.jwtService.sign(payload)
    }
  }


}
