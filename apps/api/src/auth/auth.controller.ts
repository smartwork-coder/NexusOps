import { Controller, Post, Body, Get, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { GoogleAuthDto, GithubAuthDto } from './dto/auth.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('google')
  async googleAuth(@Body() dto: GoogleAuthDto) {
    return this.authService.verifyGoogleToken(dto.token);
  }

  @Post('github')
  async githubAuth(@Body() dto: GithubAuthDto) {
    return this.authService.verifyGithubToken(dto.code);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('me')
  async getMe(@Req() req: any) {
    const user = req.user; // injected by JwtStrategy
    const organizations = await this.authService.getMyOrganizations(user.userId);
    return {
      user,
      organizations,
    };
  }
}
