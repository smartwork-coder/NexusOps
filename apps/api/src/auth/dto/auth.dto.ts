import { IsString, IsNotEmpty } from 'class-validator';

export class GoogleAuthDto {
  @IsString()
  @IsNotEmpty()
  token: string;
}

export class GithubAuthDto {
  @IsString()
  @IsNotEmpty()
  code: string;
}
