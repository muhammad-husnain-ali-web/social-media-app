import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/users.entity';
import { ILike, Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>
    ) { }

    async signUp(createUserDto: CreateUserDto) {

        try {
            const newUser = this.usersRepository.create({ ...createUserDto });
            return await this.usersRepository.save(newUser)

        } catch (error) {
            if (error?.code === 'ER_DUP_ENTRY' || error?.errno === 1062) {
                const message = error.sqlMessage

                if (message.includes(createUserDto.username)) {
                    throw new ConflictException({ success: false, message: 'Username already exists' });
                } else if (message.includes(createUserDto.email)) {
                    throw new ConflictException({ success: false, message: 'Email already exists' });
                } else {
                    throw new ConflictException({ success: false, message: 'Duplicate entry exists' });
                }
            }
            throw error
        }
    }

    async getUserProfile(id: number) {
        const user = await this.usersRepository.findOne({
            where: { id },
            select: { id: true, name: true, username: true },
            relations: ['posts'],
        });

        if (!user) return { success: false, message: "User not found" };

        return {
            success: true,
            user: {
                id: user.id,
                name: user.name,
                username: user.username,
                totalPosts: user.posts?.length || 0,
            },
        };
    }


    async findUserByEmail(email: string) {
        const user = await this.usersRepository.findOneBy({ email: email })
        return user
    }
    async findUserByUsername(username: string) {
        const user = await this.usersRepository.findOneBy({ username: username })
        return user
    }

    async findUserById(id: number) {
        const user = await this.usersRepository.findOneBy({ id: id })
        return user
    }


    async followUser(currentUserId: number, targetUserId: number) {
  if (currentUserId === targetUserId) {
    return { success: false, message: "You cannot follow yourself" };
  }

  const user = await this.usersRepository.findOne({
    where: { id: currentUserId },
    relations: ["following"],
  });

  const target = await this.usersRepository.findOne({ where: { id: targetUserId } });

   // ✅ Null checks
  if (!user) {
    return { success: false, message: "User not found" };
  }

  if (!target) {
    return { success: false, message: "Target user not found" };
  }

  // ✅ Avoid duplicate follow
  const alreadyFollowing = user.following.some(u => u.id === targetUserId);
  if (alreadyFollowing) {
    return { success: false, message: "You already follow this user" };
  }

  user.following.push(target);
  await this.usersRepository.save(user);

  return { success: true, message: "Followed" };
}

async unfollowUser(currentUserId: number, targetUserId: number) {
  const user = await this.usersRepository.findOne({
    where: { id: currentUserId },
    relations: ["following"],
  });

  if (!user) {
    return { success: false, message: "User not found" };
  }

  user.following = user.following.filter(u => u.id !== targetUserId);
  await this.usersRepository.save(user);

  return { success: true, message: "Unfollowed" };
}

async isFollowing(authUserId: number, targetUserId: number) {
  const authUser = await this.usersRepository.findOne({
    where: { id: authUserId },
    relations: ['following'],
  });
  return authUser?.following.some(u => u.id === targetUserId);
}

async findUserFollow(id: number){
  const user = await this.usersRepository.findOne({
    where: { id: id },
    relations: ["following"],
  });
  return user;
}

async searchUsers(query: string) {
  return this.usersRepository.find({
    where: [
      { username: ILike(`%${query}%`) },
      { name: ILike(`%${query}%`) },
    ],
    select: { id: true, name: true, username: true },
    take: 10, // limit to 10 results
  });
}

async nameChangeUser(id:number, name: string){
        
        await this.usersRepository.update({id: id}, {name : name})

        return
    }


}
