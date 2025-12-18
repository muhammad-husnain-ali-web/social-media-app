import { Injectable } from '@nestjs/common';
import { CreateLikeDto } from './dto/create-like.dto';
import { UpdateLikeDto } from './dto/update-like.dto';
import { Like } from './entities/like.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class LikesService {
  constructor(
        @InjectRepository(Like)
        private likesRepository: Repository<Like>
    ) { }

    async likePost(postId: number, userId: number) {
      const like = await this.likesRepository.findOne({
        where: {
        user: { id: userId },
        post: { id: postId },
      },
      relations: ['user', 'post'], // optional, if you want the full objects
    });

    if (!like) {
      const newPost = this.likesRepository.create({ post: { id: postId }, user: { id: userId }, });
          await this.likesRepository.save(newPost)
      } else {
      await this.likesRepository.delete({
        user: { id: userId },
        post: { id: postId },
      },)
    }
  }
    
  create(createLikeDto: CreateLikeDto) {
    return 'This action adds a new like';
  }

  findAll() {
    return `This action returns all likes`;
  }

  findOne(id: number) {
    return `This action returns a #${id} like`;
  }

  update(id: number, updateLikeDto: UpdateLikeDto) {
    return `This action updates a #${id} like`;
  }

  remove(id: number) {
    return `This action removes a #${id} like`;
  }
}
