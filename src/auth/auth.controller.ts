import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginAuthDto } from './dto/login-auth.dto';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from './roles.decorator';
import { UserRole } from 'src/users/entities/user.entity';
import { RolesGuard } from './roles.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @UseGuards(AuthGuard('local'))
  @Post("login")
  login(@Request() req) {
    return this.authService.login(req.user);
  }
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Get('profile')
  @Roles(UserRole.ADMIN, UserRole.DOORMAN)
  getProfile(@Request() req) {
    return req.user;
  }
}
