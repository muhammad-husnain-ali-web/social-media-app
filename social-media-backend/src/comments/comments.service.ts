import { Injectable } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { Comment } from './entities/comment.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class CommentsService {

  constructor(
        @InjectRepository(Comment)
        private commentsRepository: Repository<Comment>
    ) { }

  async commentPost(postId: number, userId: number, text: string) {
    const comment = await this.commentsRepository.findOne({
        where: {
        user: { id: userId },
        post: { id: postId },
      },
      relations: ['user', 'post'],
    });

    if (!comment) {
      const newPost = this.commentsRepository.create({ content: text, post: { id: postId }, user: { id: userId }, });
          await this.commentsRepository.save(newPost)
      } else {
        await this.commentsRepository.update(
        {
          user: { id: userId },
          post: { id: postId },
        },
        { content: text }
      );
    }
  }
  
  create(createCommentDto: CreateCommentDto) {
    return 'This action adds a new comment';
  }

  findAll() {
    return `This action returns all comments`;
  }

  findOne(id: number) {
    return `This action returns a #${id} comment`;
  }

  update(id: number, updateCommentDto: UpdateCommentDto) {
    return `This action updates a #${id} comment`;
  }

  remove(id: number) {
    return `This action removes a #${id} comment`;
  }
}
