import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { NameChangeAuthDto } from './dto/namechange-auth.dto';
import * as bcrypt from 'bcrypt';
import { UsersService } from 'src/users/users.service';
import { loginUserDto } from './dto/user-login-auth';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {

  constructor(
    private readonly usersService: UsersService,
    private jwtService: JwtService,
  ) { }

  async register(createAuthDto: CreateAuthDto) {
    if (createAuthDto.password != createAuthDto.confirmPassword) {
      throw new BadRequestException({ success: false, message: "Passwords do not match" });
    }

    const hashPassword = await this.hashSeceret(createAuthDto.password)
    const user = { name: createAuthDto.name, username: "@" + createAuthDto.username, email: createAuthDto.email, password: hashPassword }

    await this.usersService.signUp(user)

    return { success: true, message: "User registered successfully" };
  }

  async login(loginUserDto: loginUserDto, respone: any) {
    let user = await this.usersService.findUserByEmail(loginUserDto.emailOrUsername)
    if (!user) {
      const username = '@' + loginUserDto.emailOrUsername
      user = await this.usersService.findUserByUsername(username)
      if (!user) {
        throw new UnauthorizedException({ success: false, message: "Invalid credentials" })
      }
    }

    const isMatch = await bcrypt.compare(loginUserDto.password, user.password);

    if (!isMatch) {
      throw new UnauthorizedException({ success: false, message: "Invalid p credentials" });
    }

    await this.setCookiees(user, respone)

    return { success: true, message: "User found successfully", user: { _id: user.id, name: user.name, role: user.role }};
  }

  async me(request: any) {
    const payload = await this.verifyToken(request.cookies.token)

    if (payload === null) {
      throw new UnauthorizedException({ success: false, auth: false, user: null });
    }
    const user = await this.usersService.findUserById(payload.id)

    return { success: true, auth: true, user: { _id: payload.id, name: user?.name, role: payload.role } }
  }


  async logout(response: any) {
    response.clearCookie("token", {
      httpOnly: true,
      secure: false,
      path: "/",
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000,
    });
    return { success: true, message: "Logout successfully" }
  }

  private async setCookiees(user: any, response: any) {
    const payload = { id: user?.id, name: user?.name, role: user?.role };
    const token = await this.jwtService.signAsync(payload);
    response.cookie('token', token, {
      httpOnly: true,
      secure: false,
      path: '/',
      sameSite: 'lax',
      maxAge: 2 * 24 * 60 * 60 * 1000,
    });
  }
  
async getUserProfile(id: number) {
  return this.usersService.getUserProfile(id);
}


  async followUser(currentUserId: number, targetUserId: number) {
    return this.usersService.followUser(currentUserId, targetUserId);;
  }

  async unfollowUser(currentUserId: number, targetUserId: number) {
    return this.usersService.unfollowUser(currentUserId, targetUserId);;
  }
  async isFollowing(currentUserId: number, targetUserId: number) {
    return this.usersService.isFollowing(currentUserId, targetUserId);;
  }


  async searchUsers(query: string) {
  if (!query) return [];
  return this.usersService.searchUsers(query);
}


async nameChange(nameChangeDto: NameChangeAuthDto, request: any){
    await this.usersService.nameChangeUser(request.user.id, nameChangeDto.name)
    return { success: true, message: "Name change successfully", name: nameChangeDto.name }
  }


  findAll() {
    return `This action returns all auth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  update(id: number, updateAuthDto: UpdateAuthDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }

  private async hashSeceret(secert: string) {
    const saltOrRounds = 10;
    return await bcrypt.hash(secert, saltOrRounds);
  }

  private async verifyToken(token: any) {
    try {
      return await this.jwtService.verifyAsync(token, { secret: process.env.JWT_SECERET });
    } catch (e) {
      return null
    }
  }

}
