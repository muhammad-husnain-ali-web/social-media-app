import { Injectable } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Post } from './entities/post.entity';
import { In, Repository } from 'typeorm';
import { LikesService } from 'src/likes/likes.service';
import { CommentsService } from 'src/comments/comments.service';
import { UsersService } from 'src/users/users.service';
import { UploadsService } from 'src/uploads/uploads.service';
import { Express } from 'express';

@Injectable()
export class PostsService {

  constructor(
    private readonly commentsService: CommentsService,
    private readonly likesService: LikesService,
    private readonly uploadsService: UploadsService,
    private readonly usersServices: UsersService,

    @InjectRepository(Post)
    private postsRepository: Repository<Post>
  ) { }

  async createPost(createPostDto: CreatePostDto, request: any) {
    try {
      const newPost = this.postsRepository.create({ ...createPostDto, user: request.user.id });
      await this.postsRepository.save(newPost)
      return { success: true, message: "Post Saved Successfully" }

    } catch (error) {
      return { success: false, message: "Servere error" }
    }
  }

  async getAllPosts() {
    try {
      return await this.postsRepository.find({
        relations: ['user', 'likes', 'comments'],
        select: {
          user: {
            id: true,
            name: true,
            username: true,
          },
        },
        order: { createdAt: 'DESC' },
      });
    } catch (error) {

      return { success: false, message: "Servere error", error }
    }
  }

  async likePost(postId: number, userId: number) {
    const posts = await this.postsRepository.findOne({
      where: { id: postId }
    });


    if (!posts) return { success: false, message: "Post not found" };


    await this.likesService.likePost(postId, userId)

    const post = await this.postsRepository.findOne({
      where: { id: postId },
      relations: ['likes']
    });

    return { success: true, likes: post?.likes.length };
  }

  async commentPost(postId: number, userId: number, text: string) {

    const posts = await this.postsRepository.findOne({
      where: { id: postId }
    });


    if (!posts) return { success: false, message: "Post not found" };


    await this.commentsService.commentPost(postId, userId, text)

    const post = await this.postsRepository.findOne({
      where: { id: postId },
      relations: ['comments']
    });
    return { success: true, comments: post?.comments.length };
  }

  async getPostsByUser(userId: number) {
    try {
      return await this.postsRepository.find({
        where: { user: { id: userId } },
        relations: ['user', 'likes', 'comments'],
        select: {
          user: {
            id: true,
            name: true,
            username: true,
          },
        },
        order: { createdAt: 'DESC' },
      });
    } catch (error) {

      return { success: false, message: "Servere error", error }
    }
  }

  // async getTimelinePosts(userId: number) {
  //   // 1. Get all users that current user follows
  //   const user = await this.usersServices.findUserFollow(userId)
  //   const followingIds = user?.following?.map(u => u.id);

  //   if (followingIds?.length === 0) return []

  //   return this.postsRepository.find({
  //     where: { user: { id: In(followingIds) } },
  //     relations: ['user', 'likes', 'comments'],
  //     select: {
  //       user: {
  //         id: true,
  //         name: true,
  //         username: true,
  //       },
  //     },
  //     order: { createdAt: 'DESC' },
  //   });
  // }

  // }

  async getTimelinePosts(userId: number) {
  // Get the user with their following relation
  const user = await this.usersServices.findUserFollow(userId);

  // Safely extract following user IDs (always an array)
  const followingIds = user?.following?.map(u => u.id) ?? [];

  // If user follows no one, return empty array
  if (followingIds.length === 0) return [];

  return await this.postsRepository.find({
    where: {
      user: {
        id: In(followingIds),
      },
    },
    relations: ['user', 'likes', 'comments'],
    select: {
      user: {
        id: true,
        name: true,
        username: true,
      },
    },
    order: { createdAt: 'DESC' },
  });
}

async getComments(postId: number) {
  const post = await this.postsRepository.findOne({
    where: { id: postId },
    relations: ['comments', 'comments.user'],
  });

  if (!post) return { success: false, message: "Post not found" };

  return post.comments.map(c => ({
    id: c.id,
    content: c.content,
    user: {
      id: c.user.id,
      name: c.user.name,
      username: c.user.username,
    },
    createdAt: c.createdAt,
  }));
}

  async imageUpload(file: Express.Multer.File, request: any){
    const result = await this.uploadsService.uploadImage(file.path, request.user.id)
    return { success: true, message: "Profile picture updated", url: result.secure_url }
  }


findOne(id: number) {
  return `This action returns a #${id} post`;
}

update(id: number, updatePostDto: UpdatePostDto) {
  return `This action updates a #${id} post`;
}

remove(id: number) {
  return `This action removes a #${id} post`;
}
}
